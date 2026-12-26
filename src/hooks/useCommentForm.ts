import { useState } from 'react';
import type { FormEvent } from 'react';
import { CommentData } from '../types/Comment';
import { ErrorMessage } from '../types/ErrorMessage';

type FormErrors = Record<keyof CommentData, ErrorMessage>;

export function useCommentForm(
  onAdd: (newComment: CommentData) => Promise<boolean>,
) {
  const [formData, setFormData] = useState<CommentData>({
    name: '',
    email: '',
    body: '',
  });

  const [formErrors, setFormErrors] = useState<FormErrors>({
    name: ErrorMessage.None,
    email: ErrorMessage.None,
    body: ErrorMessage.None,
  });

  function validateForm() {
    const errors = {
      name: !formData.name.trim()
        ? ErrorMessage.NameRequired
        : ErrorMessage.None,
      email: !formData.email.trim()
        ? ErrorMessage.EmailRequired
        : ErrorMessage.None,
      body: !formData.body.trim()
        ? ErrorMessage.BodyRequired
        : ErrorMessage.None,
    };

    setFormErrors(errors);

    return !errors.name && !errors.email && !errors.body;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const isValid = validateForm();

    if (!isValid) {
      return;
    }

    onAdd(formData).then(isSuccess => {
      if (isSuccess) {
        setFormData(prevData => ({
          ...prevData,
          body: '',
        }));
      }
    });
  }

  function handleChange(field: keyof CommentData, value: string) {
    setFormErrors(prevErrors => ({
      ...prevErrors,
      [field]: ErrorMessage.None,
    }));

    setFormData(prevData => ({
      ...prevData,
      [field]: value,
    }));
  }

  function handleClear() {
    setFormErrors({
      name: ErrorMessage.None,
      email: ErrorMessage.None,
      body: ErrorMessage.None,
    });

    setFormData({
      name: '',
      email: '',
      body: '',
    });
  }

  return {
    formData,
    formErrors,
    handleSubmit,
    handleChange,
    handleClear,
  };
}
