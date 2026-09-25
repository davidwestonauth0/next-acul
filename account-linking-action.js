const { ManagementClient } = require("auth0");
const crypto = require('crypto');

/**
 * @param {Event} event - Event object
 * @returns {Promise<Array<Types.User>>} - List of users with the same email address
 */
async function getUsersWithSameEmail(event) {
  const management = new ManagementClient({
    domain: event.secrets.domain, // eg. jacobo-testing.us.auth0.com
    clientId: event.secrets.clientId,
    clientSecret: event.secrets.clientSecret,
  });

  const { data } = await management.usersByEmail.getByEmail({
    email: event.user.email,
    fields: 'email,email_verified,user_id,identities',
    include_fields: true,
  });

  return data;
}

async function verify(api, custom_domain, client_id, nonce, id_token) {

    const jwt = require('jsonwebtoken');
    const jwksClient = require('jwks-rsa');
    const client = jwksClient({
        jwksUri: `https://${custom_domain}/.well-known/jwks.json`
    });
    function getKey(header, callback) {
        const {
            value: signingKey
        } = api.cache.get(`key-${header.kid}`) || {};
        if (!signingKey) {
            console.log(`cache MIS signing key: ${header.kid}`);
            client.getSigningKey(header.kid, (err, key) => {
                if (err) {
                    console.log('failed to download signing key: ', err.message);
                    return callback(err);
                }
                const signingKey = key.publicKey || key.rsaPublicKey;
                const result = api.cache.set(`key-${header.kid}`, signingKey);
                if (result?.type === 'error') {
                    console.log('failed to set signing key in the cache', result.code);
                }
                callback(null, signingKey);
            });
        } else {
            callback(null, signingKey);
        }
    }
    return new Promise((resolve, reject) => {
        jwt.verify(id_token, getKey, {
            issuer: `https://${custom_domain}/`,
            audience: client_id,
            nonce,
            algorithms: 'RS256'
        }, (err, decoded) => {
            if (err) reject(err);
            else resolve(decoded);
        });
    });
}


async function linkAndMakePrimary(event, api, primary_user, secondary_user, secondary_provider) {

    const {
        ManagementClient,
        AuthenticationClient
    } = require('auth0');
    let {
        value: token
    } = api.cache.get('management-token') || {};
    const {
        domain,
        clientId,
        clientSecret
    } = event.secrets || {};
    if (!token) {
        const cc = new AuthenticationClient({
            domain,
            clientId,
            clientSecret
        });
        try {
            const {
                data
            } = await cc.oauth.clientCredentialsGrant({
                scope: `update:users read:users`,
                audience: `https://${domain}/api/v2/`
            });
            token = data?.access_token;
            if (!token) {
                console.log('failed get api v2 cc token');
                return;
            }
            console.log('cache MIS m2m token!');
            const result = api.cache.set('management-token', token, {
                ttl: data.expires_in * 1000
            });
            if (result?.type === 'error') {
                console.log('failed to set the token in the cache with error code', result.code);
            }
        } catch (err) {
            console.log('failed calling cc grant', err);
            return;
        }
    }
    const client = new ManagementClient({
        domain,
        token
    });

        try {
            await client.users.link({
                id: primary_user
            }, {
                user_id: secondary_user,
                provider: secondary_provider
            });
            console.log(`link successful ${secondary_user} to ${primary_user}`);
        } catch (err) {
            console.log(`unable to link, no changes. error: ${JSON.stringify(err)}`);
            return;
        }
        api.authentication.setPrimaryUser(primary_user);
        console.log(`changed primary from  ${secondary_user}to ${primary_user}`);


}

async function createDbUser(event, api) {
  console.log("in create db user");

    const {
        ManagementClient,
        AuthenticationClient
    } = require('auth0');

    let {
        value: token
    } = api.cache.get('management-token') || {};
    const {
        domain,
        clientId,
        clientSecret,
        dbConnectionName // name of the target DB connection, e.g. "Username-Password-Authentication"
    } = event.secrets || {};

    if (!token) {
        const cc = new AuthenticationClient({
            domain,
            clientId,
            clientSecret
        });
        try {
            const {
                data
            } = await cc.oauth.clientCredentialsGrant({
                scope: `create:users update:users read:users`,
                audience: `https://${domain}/api/v2/`
            });
            token = data?.access_token;
            if (!token) {
                console.log('failed get api v2 cc token');
                return;
            }
            console.log('cache MIS m2m token!');
            const result = api.cache.set('management-token', token, {
                ttl: data.expires_in * 1000
            });
            if (result?.type === 'error') {
                console.log('failed to set the token in the cache with error code', result.code);
            }
        } catch (err) {
            console.log('failed calling cc grant', err);
            return;
        }
    }
    const client = new ManagementClient({
        domain,
        token
    });

    // Create the db user with event.user.email and a throwaway password. The password is
    // immediately proven usable below via a resource owner password grant login, then never
    // surfaced or reused again — this identity should only ever be reached by being linked in.
    const connection = dbConnectionName || 'Username-Password-Authentication';
    const password = crypto.randomBytes(24).toString('base64');
    let newUser;
    try {
        const {
            data
        } = await client.users.create({
            connection,
            email: event.user.email,
            password,
            email_verified: true,
            verify_email: false
        });
        newUser = data;
        console.log(`created db user ${newUser.user_id} for ${event.user.email}`);
    } catch (err) {
        console.log(`unable to create db user, no changes. error: ${JSON.stringify(err)}`);
        return;
    }

    // Log the new user in via the resource owner password grant, against the DB connection
    // realm, so we get back a real id_token for them — then hand it to linkAndMakePrimary
    // the same way the social-account-linking continuation (onContinuePostLogin) already does,
    // instead of duplicating the link()/setPrimaryUser() calls here.
    const authClient = new AuthenticationClient({
        domain,
        clientId: event.client.client_id,
    });

    let token_set;
    try {
        const { data } = await authClient.oauth.passwordGrant({
            username: event.user.email,
            password,
            realm: connection,
            scope: 'openid'
        });
        token_set = data;
    } catch (err) {
        console.log(`unable to log in newly created db user, no changes. error: ${JSON.stringify(err)}`);
        return;
    }

    if (!token_set?.id_token) {
        console.log('password grant did not return an id_token, no changes');
        return;
    }

    const decoded = await verify(api, event.request.hostname, event.client.client_id, undefined, token_set.id_token);
    await linkAndMakePrimary(event, api, decoded.sub, event.user.user_id, event.connection.strategy);
}


/**
 * @param {Event} event - Event object.
 * @param {Array<Types.User>} candidate_users - List of users that match the same email address
 * @returns {Array<{ user_id: Types.User["user_id"], provider: Types.UserIdentity["provider"], connection: Types.UserIdentity["connection"]}>} - List of candidate identities
 */
function getCandidateIdentitiesWithVerifiedEmail(event, candidate_users) {
  return candidate_users
  // Removes current user from candidate identities and checks the email is verified
  .filter((user) => user.user_id !== event.user.user_id && user.email_verified === true)
  .flatMap((user) => user.identities)
  .map((user) => {
    return {
      user_id: user.user_id,
      provider: user.provider,
      connection: user.connection,
    }
  })
}

function getCandidateUserIds(cantidate_identities) {
  return cantidate_identities
    .flatMap((user) => `${user.provider}|${user.user_id}`)
}

function base64URLEncode(value) {
  return value.toString('base64')
      .replace(/\+/g, '-')
      .replace(/\//g, '_')
      .replace(/=/g, '');
};

function generateCodeVerifier() {
 return base64URLEncode(crypto.randomBytes(32));
}

function sha256(buffer) {
  return crypto.createHash('sha256').update(buffer).digest();
}

function generateCodeChallenge(code_verifier) {
  return base64URLEncode(sha256(code_verifier));
}

function generateNonce() {
  return base64URLEncode(crypto.randomBytes(32));
}

/**
* @param {Event} event - Event object
* @returns {boolean} - Boolean to decide if we prompt the user with an account linking flow
*/
function shouldPromptAccountLinking(event) {
 return event.connection.strategy == 'google-oauth2' && event.user.identities.length < 2 && event.request.query.account_linking !== 'true' && event.user.email_verified === true
}

/**
* @param {Event} event - Details about the user and the context in which they are logging in.
* @param {PostLoginAPI} api - Interface whose methods can be used to change the behavior of the login.
*/
exports.onExecutePostLogin = async (event, api) => {
  console.log("in account linking");
  if (shouldPromptAccountLinking(event)) {
    const candidate_users = await getUsersWithSameEmail(event);

    if (!Array.isArray(candidate_users)) {
      return;
    }

    const candidate_identities = getCandidateIdentitiesWithVerifiedEmail(event, candidate_users);
    console.log(candidate_identities);
    console.log(candidate_identities.length);
    if (!candidate_identities.length) {
      await createDbUser(event, api);
      //return;
    } else {
    console.log("duioufd");
    if (candidate_identities.length == 0) {
      await createDbUser(event, api);
      return;
    }
    console.log("dfd");
    const candidate_user_ids = getCandidateUserIds(candidate_identities);

    const code_verifier = generateCodeVerifier();
    const code_challenge = generateCodeChallenge(code_verifier);
    const nonce = generateNonce();

    api.prompt.render(event.secrets.FORM_ID, {
      vars: {
        candidate_identities,
        candidate_user_ids,
        code_verifier,
        code_challenge,
        nonce,
        m2m_hostname: event.secrets.domain, // eg. jacobo-testing.us.auth0.com
        m2m_client_id: event.secrets.clientId,
        m2m_client_secret: event.secrets.clientSecret,
        app_hostname: event.request.hostname,
        app_client_id: event.client.client_id,
        app_client_secret: event.secrets.appClientSecret
      }
    });
    }
  }
}

/**
* @param {Event} event - Details about the user and the context in which they are logging in.
* @param {PostLoginAPI} api - Interface whose methods can be used to change the behavior of the login.
*/
exports.onContinuePostLogin = async (event, api) => {
    console.log("here in on continue");
  console.log(event);
  if (event.prompt.vars.id_token) {
    var token = await verify(api, event.request.hostname, event.client.client_id, event.prompt.vars.nonce, event.prompt.vars.id_token);
    console.log(token);
    await linkAndMakePrimary(event, api, token.sub, event.user.user_id, event.connection.strategy)
  }

  }
