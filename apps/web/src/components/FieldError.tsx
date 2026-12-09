interface FieldErrorProps {
  message: string | undefined;
}

export default function FieldError({ message }: FieldErrorProps) {
  if (!message) {
    return null;
  }

  return <p className="text-sm text-red-500">{message}</p>;
}
