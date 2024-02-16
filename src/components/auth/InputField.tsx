"use client";

interface InputFieldProps extends React.ComponentProps<"input"> {
  /**
   * Label of the input
   */
  label: string;

  /**
   * Classes to modify the input style
   */
  className?: string;

  /**
   * Placeholder of the input
   */
  placeholder: string;

  /**
   * Id of the input
   */
  id: string;

  /**
   * Type of the input field
   */
  type?: string;

  /**
   * Value of the input field
   */
  value?: string;

  /**
   * Whether the current value is valid or not
   */
  isValid: boolean;
}

export default function InputField({
  label,
  placeholder,
  id,
  type = "text",
  value,
  isValid,
  ...props
}: InputFieldProps) {
  return (
    <div className="h-full w-full mt-3">
      <label htmlFor={id} className="font-medium">
        {label}
      </label>
      <input
        className={`mt-2 h-full w-full min-h-[44px] min-w-[300px] rounded-[7px] border px-3 py-4 text-base font-normal text-blue-gray-900 outline outline-0 focus:border-1 
         focus:border-primary-500 ${props.className}
         ${!isValid && "border-red-500 focus:border-red-500"}`}
        id={id}
        placeholder={placeholder}
        type={type}
        value={value}
        {...props}
      />
    </div>
  );
}
