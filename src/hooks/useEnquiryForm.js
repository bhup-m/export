import { useEffect, useRef, useState } from "react";

import {
  useLocation,
  useSearchParams,
} from "react-router-dom";

import { useForm } from "react-hook-form";

import { getActiveProducts } from "../data/products";

import {
  quantityUnits,
  enquiryTypes,
} from "../data/contactDetails";

import {
  enquiryCountries,
  getEnquiryContext,
} from "../utils/enquiryContext";

import {
  createEnquiryValidationRules,
  normalizeEnquiryPayload,
} from "../utils/enquiryValidation";

import {
  submitEnquiry,
  EnquiryApiError,
} from "../services/enquiryService";

const defaultValues = {
  fullName: "",
  companyName: "",
  email: "",
  phone: "",
  country: "",
  product: "",
  quantity: "",
  unit: "Metric Tons (MT)",
  enquiryType: "Product Quotation",
  message: "",
  consent: false,
};

const allowedFields = new Set(
  Object.keys(defaultValues)
);

const initialSubmissionStatus = {
  type: "idle",
  message: "",
  enquiryId: null,
};

function getContextualDefaultValues(searchParams) {
  const context = getEnquiryContext(searchParams);

  return {
    ...defaultValues,
    product: context.product || defaultValues.product,
    country: context.country || defaultValues.country,
    enquiryType:
      context.enquiryType || defaultValues.enquiryType,
  };
}

export default function useEnquiryForm() {
  const [searchParams] = useSearchParams();
  const location = useLocation();

  const lastContextKey = useRef(null);
  const submissionLock = useRef(false);

  const [submissionStatus, setSubmissionStatus] =
    useState(initialSubmissionStatus);

  const {
    register,
    handleSubmit,
    setValue,
    setError,
    clearErrors,
    reset,
    watch,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues:
      getContextualDefaultValues(searchParams),
    mode: "onTouched",
    reValidateMode: "onChange",
    shouldFocusError: true,
  });

  const productOptions = [
    ...new Set([
      ...getActiveProducts().map(
        (product) => product.name
      ),
      "Multiple Products",
      "Other / Custom Requirement",
    ]),
  ];

  const validationRules =
    createEnquiryValidationRules({
      countries: enquiryCountries,
      productOptions,
      quantityUnits,
      enquiryTypes,
    });

  useEffect(() => {
    const contextKey =
      `${location.pathname}:${location.search}`;

    if (lastContextKey.current === contextKey) {
      return;
    }

    const isInitialContext =
      lastContextKey.current === null;

    lastContextKey.current = contextKey;

    if (isInitialContext) {
      return;
    }

    const context =
      getContextualDefaultValues(searchParams);

    const options = {
      shouldValidate: false,
      shouldDirty: false,
      shouldTouch: false,
    };

    setValue("product", context.product, options);

    setValue("country", context.country, options);

    setValue(
      "enquiryType",
      context.enquiryType,
      options
    );

    clearErrors([
      "product",
      "country",
      "enquiryType",
    ]);

    setSubmissionStatus(initialSubmissionStatus);
  }, [
    location.pathname,
    location.search,
    searchParams,
    setValue,
    clearErrors,
  ]);

  const applyServerErrors = (error) => {
    if (
      !Array.isArray(error?.fieldErrors)
    ) {
      return;
    }

    error.fieldErrors.forEach(
      ({ field, message }) => {
        if (
          allowedFields.has(field) &&
          typeof message === "string"
        ) {
          setError(field, {
            type: "server",
            message,
          });
        }
      }
    );
  };

  const onSubmit = async (data) => {
    if (submissionLock.current) {
      return;
    }

    submissionLock.current = true;

    clearErrors();

    setSubmissionStatus(initialSubmissionStatus);

    try {
      const payload =
        normalizeEnquiryPayload(data);

      const response =
        await submitEnquiry(payload);

      const enquiryId =
        response?.enquiryId ||
        response?.data?.enquiryId ||
        null;

      reset(
        getContextualDefaultValues(searchParams)
      );

      setSubmissionStatus({
        type: "success",
        enquiryId,
        message: enquiryId
          ? `Thank you for your business enquiry. Your requirements have been submitted successfully. Your enquiry reference is ${enquiryId}.`
          : "Thank you for your business enquiry. Your requirements have been submitted successfully.",
      });
    } catch (error) {
      applyServerErrors(error);

      setSubmissionStatus({
        type: "error",
        enquiryId: null,
        message:
          error instanceof EnquiryApiError
            ? error.message
            : "Unable to submit your enquiry. Please try again.",
      });
    } finally {
      submissionLock.current = false;
    }
  };

  const onInvalid = () => {
    setSubmissionStatus({
      type: "error",
      enquiryId: null,
      message:
        "Please review the highlighted fields before submitting your enquiry.",
    });
  };

  return {
    register,
    handleSubmit,
    setValue,
    reset,
    watch,

    errors,
    isSubmitting,
    submissionStatus,

    countries: enquiryCountries,
    productOptions,
    quantityUnits,
    enquiryTypes,
    validationRules,

    onSubmit,
    onInvalid,
  };
}