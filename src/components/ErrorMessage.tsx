import { ErrorList } from "./ui/ErrorList";

type ErrorMessageProps = {
  errors?: Array<{ message?: string } | string>;
};

export const ErrorMessage: React.FC<ErrorMessageProps> = ({ errors }) => (
  <ErrorList errors={errors} />
);
