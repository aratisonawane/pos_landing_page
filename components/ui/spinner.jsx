import { LoaderIcon  } from "lucide-react"

import { cn } from "../../src/lib/utils"

function Spinner({
  className,
  ...props
}) {
  return (
    <LoaderIcon 
      role="status"
      aria-label="Loading"
      className={cn("size-4 animate-spin", className)}
      {...props} />
  );
}

export { Spinner }
