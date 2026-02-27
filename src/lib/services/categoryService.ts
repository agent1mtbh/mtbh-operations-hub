import { type DocumentCategory } from "@/types";
import { CATEGORY_LABELS } from "@/utils/constants";

export const categoryService = {
  listCategories: (): { value: DocumentCategory; label: string }[] =>
    Object.entries(CATEGORY_LABELS).map(([value, label]) => ({
      value: value as DocumentCategory,
      label
    }))
};
