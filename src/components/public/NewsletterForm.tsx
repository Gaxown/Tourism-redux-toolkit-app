// src/components/public/NewsletterForm.tsx
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import type { NewsletterFormData } from "../../types";
import styles from "./NewsletterForm.module.css";

const schema = yup.object({
  email: yup
    .string()
    .email("Please enter a valid email address")
    .required("Email is required"),
});

interface NewsletterFormProps {
  variant?: "home" | "footer";
}

export const NewsletterForm = ({ variant = "home" }: NewsletterFormProps) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<NewsletterFormData>({
    resolver: yupResolver(schema),
  });

  const onSubmit = (data: NewsletterFormData) => {
    // TODO: Implement newsletter subscription
    // TODO: Connect to n8n webhook for Google Sheets automation
    // TODO: Show success toast notification
    console.log("Newsletter signup:", data);
    reset();
  };

  return (
    <form
      className={`${styles.form} ${styles[variant]}`}
      onSubmit={handleSubmit(onSubmit)}
    >
      <div>
        <input
          type="email"
          placeholder="Enter your email"
          className={styles.input}
          {...register("email")}
        />
        {errors.email && <p className={styles.error}>{errors.email.message}</p>}
      </div>
      <button type="submit" className={styles.button}>
        Subscribe
      </button>
    </form>
  );
};
