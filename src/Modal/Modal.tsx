import css from "./Modal.module.css";
import { createPortal } from "react-dom";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { AddTask } from "../services/api";
import type { NewTaskBody } from "../type";
interface FormValues {
  title: string;
  description: string;
}

const initialValues: FormValues = {
  title: "",
  description: "",
};
const validationSchema = Yup.object({
  title: Yup.string().min(3, "Min 3").max(20, "max 20").required("required"),
  description: Yup.string()
    .min(3, "Min 3")
    .max(50, "max 50")
    .required("required"),
});
interface ModalProps {
  onClose: () => void;
}
const Modal = ({ onClose }: ModalProps) => {
  
  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };
  const handleSubmit = (values: FormValues) => {
    mutation.mutate(values)
    
  };
  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: (newTask: NewTaskBody) => AddTask(newTask),
    onSuccess: () => { onClose(); queryClient.invalidateQueries({ queryKey: ["tasks"] });} 
    
  });
  return createPortal(
    <div className={css.backdrop} onClick={handleClick}>
      <div className={css.modal}>
        <button className={css.btn} onClick={onClose}>
          Close
        </button>
        <Formik
          initialValues={initialValues}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
        >
          <Form className={css.form}>
            <label className={css.label} htmlFor="title">
              Title
            </label>
            <Field
              name="title"
              id="title"
              type="text"
              className={css.input}
            ></Field>
            <ErrorMessage name="title" component="span" className={css.error} />
            <label className={css.label} htmlFor="description">
              Description
            </label>
            <Field
              className={css.textarea}
              id="description"
              name="description"
              as="textarea"
              rows={4}
            ></Field>
            <ErrorMessage
              className={css.error}
              name="description"
              component="span"
            />
            <button className={css.submit} type="submit" disabled = {mutation.isPending}>
              {mutation.isPending?'Creating...' : 'Create'}
            </button>
          </Form>
        </Formik>
      </div>
    </div>,
    document.body,
  );
};

export default Modal;
