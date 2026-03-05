"use client";

import { LogInIcon } from "lucide-react";
import { useActionState, useEffect } from "react";
import { toast } from "react-toastify";
import { loginAction } from "@/actions/login/login-action";
import { Button } from "@/components/Button";
import { InputText } from "@/components/InputText";

export function LoginForm() {
  const initialState = {
    username: "",
    error: "",
  };
  const [state, action, isPending] = useActionState(loginAction, initialState);

  useEffect(() => {
    if (state.error) {
      toast.dismiss();
      toast.error(state.error);
    }
  }, [state]);

  return (
    <div className="flex items-center justify-center text-center max-w-sm mt-16 mb-32 mx-auto">
      <form action={action} className="flex-1 flex flex-col gap-6">
        <InputText
          type="text"
          name="username"
          labelText="User"
          placeholder="Your user"
          disabled={isPending}
          defaultValue={state.username}
        />

        <InputText
          type="password"
          name="password"
          labelText="password"
          placeholder="Your password"
          disabled={isPending}
        />

        <Button disabled={false} type="submit" className="mt-4">
          <LogInIcon />
          Log in
        </Button>

        {!!state.error && <p className="text-red-600">{state.error}</p>}
      </form>
    </div>
  );
}
