import { ExclamationTriangleIcon } from '@heroicons/react/24/outline';

interface ErrorMessageProps {
  message: string;
}

export function ErrorMessage({ message }: ErrorMessageProps) {
  return (
    <div className="bg-red-500 bg-opacity-10 border border-red-500 rounded-lg p-6">
      <div className="flex items-center space-x-3">
        <ExclamationTriangleIcon className="w-6 h-6 text-red-500" />
        <p className="text-red-500">{message}</p>
      </div>
    </div>
  );
}
