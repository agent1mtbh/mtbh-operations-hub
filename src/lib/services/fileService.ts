import { supabase } from "@/lib/supabaseClient";

const BUCKET = "mtbh-operations-hub-files";

export const fileService = {
  uploadDocumentFile: async (file: File): Promise<string | null> => {
    if (!supabase) {
      return null;
    }

    const path = `${Date.now()}-${file.name}`;
    const { error } = await supabase.storage.from(BUCKET).upload(path, file, {
      upsert: false
    });

    if (error) {
      throw new Error(`File upload failed: ${error.message}`);
    }

    return path;
  }
};
