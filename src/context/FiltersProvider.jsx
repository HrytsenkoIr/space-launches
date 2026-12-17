import { FormProvider, useForm } from "react-hook-form";
import { DEFAULT_FILTERS } from "../config/filters";

export function FiltersProvider({ children }) {
    const form = useForm({ defaultValues: DEFAULT_FILTERS });

    return <FormProvider {...form}>{children}</FormProvider>;
}
