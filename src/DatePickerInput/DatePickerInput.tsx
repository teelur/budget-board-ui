import { DatePickerInput as MantineDatePickerInput } from "@mantine/dates";
import type {
  DatePickerInputProps as MantineDatePickerInputProps,
  DatePickerType,
} from "@mantine/dates";
import {
  ensureMantineProvider,
  mergeInputClassNames,
  mergeInputStyles,
  mergeInputModalProps,
  mergeInputPopoverProps,
  useBBUIInputStyles,
} from "../shared/inputStyles";
import popoverClasses from "../shared/datePickerStyles.module.css";

export type DatePickerInputProps<Type extends DatePickerType = "default"> =
  MantineDatePickerInputProps<Type>;

export function DatePickerInput<Type extends DatePickerType = "default">(
  props: DatePickerInputProps<Type>,
) {
  const {
    className,
    classNames,
    clearButtonProps,
    modalProps,
    popoverProps,
    ref,
    styles,
    wrapperProps,
    ...datePickerInputProps
  } = props;
  const inputStyles = useBBUIInputStyles();

  const control = (
    <MantineDatePickerInput<Type>
      {...datePickerInputProps}
      firstDayOfWeek={datePickerInputProps.firstDayOfWeek ?? 0}
      {...(ref === undefined ? {} : { ref })}
      className={className}
      clearButtonProps={{ "aria-label": "Clear date", ...clearButtonProps }}
      classNames={mergeInputClassNames(classNames, {
        root: inputStyles.classes.root,
        input: inputStyles.classes.input,
        placeholder: inputStyles.classes.placeholder,
      })}
      styles={mergeInputStyles(styles, "root", inputStyles.wrapperStyle)}
      modalProps={mergeInputModalProps(
        modalProps,
        popoverClasses.dropdown!,
        inputStyles.calendarDropdownStyle,
      )}
      popoverProps={mergeInputPopoverProps(
        popoverProps,
        popoverClasses.dropdown!,
        inputStyles.calendarDropdownStyle,
      )}
      wrapperProps={inputStyles.getWrapperProps(wrapperProps)}
    />
  );

  return ensureMantineProvider(control, inputStyles.hasMantineContext);
}
