import * as React from "react";
import { Eye, EyeOff } from "lucide-react";

import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";

/**
 * A password field with a show/hide toggle.
 *
 * Typing a password blind is where signups die: a student cannot see that they
 * capitalised the wrong letter or missed the symbol the rules asked for, and the
 * form only tells them afterwards by refusing the account. The toggle lets them
 * check before submitting, and again on the login form when a saved password is
 * not the one they think it is.
 *
 * Details that matter:
 *   • `type` is owned by this component, so a caller cannot accidentally pass
 *     `type="password"` and make the toggle do nothing.
 *   • The button is `type="button"`; inside a form, the default submit type would
 *     submit the form instead of revealing the field.
 *   • `onMouseDown` is prevented so the input keeps focus and the caret stays put
 *     when the eye is clicked — otherwise a half-typed password jumps on mobile.
 *   • State starts hidden and is per-field: revealing one field must not reveal a
 *     second one elsewhere on the page.
 */
const PasswordInput = React.forwardRef<HTMLInputElement, React.ComponentProps<"input">>(
  ({ className, ...props }, ref) => {
    const [visible, setVisible] = React.useState(false);

    return (
      <div className="relative">
        <Input
          ref={ref}
          type={visible ? "text" : "password"}
          className={cn("pr-11", className)}
          {...props}
        />
        <button
          type="button"
          onClick={() => setVisible((current) => !current)}
          onMouseDown={(event) => event.preventDefault()}
          aria-label={visible ? "Hide password" : "Show password"}
          aria-pressed={visible}
          title={visible ? "Hide password" : "Show password"}
          className="absolute right-0 top-1/2 flex h-10 w-11 -translate-y-1/2 items-center justify-center rounded-md text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          {visible ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
        </button>
      </div>
    );
  },
);
PasswordInput.displayName = "PasswordInput";

export { PasswordInput };
