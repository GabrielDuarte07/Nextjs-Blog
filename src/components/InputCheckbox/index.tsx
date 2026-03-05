import clsx from "clsx";
import { useId } from "react";

type InputCheckboxProps = {
  labelText?: string;
  type?: "checkbox";
} & React.ComponentProps<"input">;

export function InputCheckbox({
  type = "checkbox",
  labelText,
  ...props
}: InputCheckboxProps) {
  const id = useId();

  return (
    <div className="flex items-center gap-2">
      <input
        {...props}
        id={id}
        type={type}
        className={clsx(
          "w-4 h-4 outline-0 focus:ring-2 focus:ring-blue-500",
          props.className,
        )}
      />

      {labelText && (
        <label className="text-sm" htmlFor={id}>
          {labelText}
        </label>
      )}
    </div>
  );
}
