import { useState } from "react";
import { FirebaseError } from "firebase/app";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/Button/Button";
import { ErrorMessage } from "@/components/ErrorMessage/ErrorMessage";
import { Field } from "@/components/Field/Field";
import { PasswordInput } from "@/components/PasswordInput/PasswordInput";
import { deleteAccountSchema } from "@/features/auth/schemas/authSchemas";
import { deleteAccount } from "@/features/auth/services/authService";
import { getAuthErrorMessage } from "@/features/auth/utils/getAuthErrorMessage";
import type { DeleteAccountFormValues } from "@/features/auth/schemas/authSchemas";
import styles from "./DeleteAccount.module.css";

export function DeleteAccount() {
  const [isConfirming, setIsConfirming] = useState(false);
  const [deleteError, setDeleteError] = useState("");
  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<DeleteAccountFormValues>({
    resolver: zodResolver(deleteAccountSchema),
    defaultValues: { password: "" },
  });

  function handleStart() {
    setIsConfirming(true);
  }

  function handleCancel() {
    reset();
    setDeleteError("");
    setIsConfirming(false);
  }

  async function onSubmit({ password }: DeleteAccountFormValues) {
    setDeleteError("");
    try {
      await deleteAccount(password);
    } catch (err) {
      console.error(err);
      if (
        err instanceof FirebaseError &&
        err.code === "auth/invalid-credential"
      ) {
        setError("password", { message: "Incorrect password." });
        return;
      }
      setDeleteError(getAuthErrorMessage(err));
    }
  }

  if (!isConfirming) {
    return (
      <section className={styles.card}>
        <h2 className={styles.title}>Delete account</h2>
        <p className={styles.text}>
          Removes your account and all your days and workouts. This cannot be
          undone.
        </p>
        <Button variant="dangerSecondary" onClick={handleStart}>
          Delete account
        </Button>
      </section>
    );
  }

  return (
    <form className={styles.card} onSubmit={handleSubmit(onSubmit)} noValidate>
      <h2 className={styles.title}>Delete your account?</h2>
      <p className={styles.text}>
        Enter your password to confirm. Your days and workouts will be deleted
        for good.
      </p>
      <Field label="Password" error={errors.password?.message}>
        {(controlProps) => (
          <PasswordInput
            {...controlProps}
            {...register("password")}
            autoComplete="current-password"
            autoFocus
          />
        )}
      </Field>
      {deleteError && <ErrorMessage role="alert">{deleteError}</ErrorMessage>}
      <div className={styles.actions}>
        <Button
          variant="secondary"
          onClick={handleCancel}
          disabled={isSubmitting}
        >
          Cancel
        </Button>
        <Button type="submit" variant="danger" disabled={isSubmitting}>
          Delete account
        </Button>
      </div>
    </form>
  );
}
