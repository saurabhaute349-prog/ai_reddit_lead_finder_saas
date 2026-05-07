"use client"

import * as React from "react"
import { z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { motion } from "framer-motion"
import { Mail } from "lucide-react"
import { toast } from "sonner"

import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"
import { signInWithEmailOtp, signInWithOAuth } from "@/lib/supabase/auth"

const schema = z.object({
  email: z.string().trim().email("Enter a valid email"),
})

export type AuthFormValues = z.infer<typeof schema>

export function AuthForm({
  nextPath,
  onOtpSent,
}: {
  nextPath: string
  onOtpSent: (email: string) => void
}) {
  const [isLoading, setIsLoading] = React.useState(false)
  const [oauthLoading, setOauthLoading] = React.useState<null | "google">(null)

  const form = useForm<AuthFormValues>({
    resolver: zodResolver(schema),
    defaultValues: { email: "" },
    mode: "onChange",
  })

  const submit = form.handleSubmit(async (values) => {
    setIsLoading(true)
    try {
      const { error } = await signInWithEmailOtp(values.email)
      if (error) {
        toast.error(error.message)
        return
      }
      toast.success("OTP sent. Check your email for the 6-digit code.")
      onOtpSent(values.email)
    } finally {
      setIsLoading(false)
    }
  })

  const startGoogle = async () => {
    setOauthLoading("google")
    try {
      const { error } = await signInWithOAuth("google", nextPath)
      if (error) toast.error(error.message)
    } finally {
      setOauthLoading(null)
    }
  }

  return (
    <div className="space-y-4">
      <Button
        type="button"
        variant="outline"
        className="h-11 w-full justify-center bg-background/20 hover:bg-background/30"
        onClick={startGoogle}
        disabled={isLoading || oauthLoading !== null}
      >
        {oauthLoading === "google" ? <Spinner /> : null}
        Continue with Google
      </Button>

      <div className="relative my-2">
        <div aria-hidden className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-border/70" />
        </div>
        <div className="relative flex justify-center">
          <span className="bg-card/60 px-3 text-xs text-muted-foreground">or</span>
        </div>
      </div>

      <form onSubmit={submit} className="space-y-3" noValidate>
        <div className="space-y-2">
          <label className="text-sm font-medium" htmlFor="email">
            Email
          </label>
          <div className="relative">
            <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              id="email"
              type="email"
              placeholder="you@company.com"
              className="pl-10"
              autoComplete="email"
              inputMode="email"
              disabled={isLoading || oauthLoading !== null}
              {...form.register("email")}
            />
          </div>
          {form.formState.errors.email ? (
            <motion.p
              role="alert"
              className="text-sm text-destructive"
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
            >
              {form.formState.errors.email.message}
            </motion.p>
          ) : null}
        </div>

        <Button
          type="submit"
          className="h-11 w-full"
          disabled={!form.formState.isValid || isLoading || oauthLoading !== null}
        >
          {isLoading ? (
            <>
              <Spinner />
              Sending OTP…
            </>
          ) : (
            "Send OTP"
          )}
        </Button>
      </form>

      <p className="text-xs text-muted-foreground">
        OTP expires in 10 minutes. You may need to wait before requesting a new one.
      </p>
    </div>
  )
}

