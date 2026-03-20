import { cn } from "../lib/utils";

const Input = ({
  name = "",
  type = "text",
  icon,
  value,
  label,
  onClick,
  onChange,
  password = false,
  className = "",
  placeholder = "",
  error = null,
  endText ,
  startText = "",
  required,
  ...props
}) => {
  return (
    <div className="w-full">
      {label && (
        <label htmlFor={name} className="text-sm capitalize text-slate-700">
          {label}
        </label>
      )}
      <div className="flex items-center relative">
        {startText && (
          <span className="absolute text-xs left-1 text-slate-700 select-none">
            {startText}
          </span>
        )}
        <input
          id={name}
          name={name}
          placeholder={placeholder}
          type={type}
          className={cn(
            "w-full pt-0.5 transition-common rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-slate-400",
            "active:bg-transparent text-sm focus:outline-none placeholder:text-xs focus:border-white",
            error && "border-rose-400",
            password && "pr-9",
            className
          )}
          onChange={onChange}
          value={value}
          {...props}
        />

        {endText && (
          <span className="absolute text-xs right-1 text-neutral-400 select-none">
            {endText}
          </span>
        )}

        {icon && !password && (
          <img
            src={icon}
            alt={name}
            loading="lazy"
            className="size-5 absolute right-1"
          />
        )}

        {password && (
          <button
            type="button"
            className="absolute right-1 p-1 hover:bg-zinc-200/40 cursor-pointer rounded-md "
            onClick={onClick}
          >
            <img src={icon} alt="password" loading="lazy" className="size-5" />
          </button>
        )}
      </div>

      {error && <p className="text-xs mt-1 ml-2 text-rose-500">{error}</p>}
    </div>
  );
};

export default Input;
