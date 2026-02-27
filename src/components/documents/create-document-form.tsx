"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { fileService } from "@/lib/services/fileService";
import { documentService } from "@/lib/services/documentService";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from "@/components/ui/select";

const schema = z.object({
  title: z.string().min(3),
  category: z.enum(["policy", "sop", "template", "governance", "control", "download"]),
  status: z.enum(["draft", "active", "archived"]),
  version: z.string().min(2),
  owner: z.string().min(2),
  tags: z.string().optional(),
  summary: z.string().min(8),
  markdownContent: z.string().min(10),
  file: z.instanceof(File).optional()
});

type FormValues = z.infer<typeof schema>;

export function CreateDocumentForm(): React.JSX.Element {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      title: "",
      category: "policy",
      status: "draft",
      version: "v1.0",
      owner: "",
      tags: "",
      summary: "",
      markdownContent: ""
    }
  });

  const onSubmit = async (values: FormValues): Promise<void> => {
    setSubmitting(true);
    setError(null);
    try {
      const uploadedPath = values.file ? await fileService.uploadDocumentFile(values.file) : null;
      const filePath = uploadedPath ?? undefined;

      await documentService.createDocument({
        ...values,
        tags: values.tags ? values.tags.split(",").map((tag) => tag.trim()).filter(Boolean) : [],
        filePath
      });

      router.push("/dashboard");
      router.refresh();
    } catch (submissionError) {
      setError(submissionError instanceof Error ? submissionError.message : "Unable to submit form");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Form {...form}>
      <form className="space-y-4" onSubmit={form.handleSubmit(onSubmit)}>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <FormField control={form.control} name="title" render={({ field }) => (
            <FormItem><FormLabel>Title</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
          )} />
          <FormField control={form.control} name="owner" render={({ field }) => (
            <FormItem><FormLabel>Owner</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
          )} />
          <FormField control={form.control} name="category" render={({ field }) => (
            <FormItem><FormLabel>Category</FormLabel><Select onValueChange={field.onChange} value={field.value}><FormControl><SelectTrigger><SelectValue /></SelectTrigger></FormControl><SelectContent>
              <SelectItem value="policy">Policy</SelectItem><SelectItem value="sop">SOP</SelectItem><SelectItem value="template">Template</SelectItem><SelectItem value="governance">Governance</SelectItem><SelectItem value="control">Control</SelectItem><SelectItem value="download">Download</SelectItem>
            </SelectContent></Select><FormMessage /></FormItem>
          )} />
          <FormField control={form.control} name="status" render={({ field }) => (
            <FormItem><FormLabel>Status</FormLabel><Select onValueChange={field.onChange} value={field.value}><FormControl><SelectTrigger><SelectValue /></SelectTrigger></FormControl><SelectContent>
              <SelectItem value="draft">Draft</SelectItem><SelectItem value="active">Active</SelectItem><SelectItem value="archived">Archived</SelectItem>
            </SelectContent></Select><FormMessage /></FormItem>
          )} />
          <FormField control={form.control} name="version" render={({ field }) => (
            <FormItem><FormLabel>Version</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
          )} />
          <FormField control={form.control} name="tags" render={({ field }) => (
            <FormItem><FormLabel>Tags (comma-separated)</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
          )} />
        </div>

        <FormField control={form.control} name="summary" render={({ field }) => (
          <FormItem><FormLabel>Summary</FormLabel><FormControl><Textarea {...field} rows={3} /></FormControl><FormMessage /></FormItem>
        )} />

        <FormField control={form.control} name="markdownContent" render={({ field }) => (
          <FormItem><FormLabel>Markdown Content</FormLabel><FormControl><Textarea {...field} rows={10} /></FormControl><FormMessage /></FormItem>
        )} />

        <FormField
          control={form.control}
          name="file"
          render={({ field: { onChange, value, ...field } }) => (
            <FormItem>
              <FormLabel>File Upload</FormLabel>
              <FormControl>
                <Input
                  {...field}
                  type="file"
                  onChange={(event) => {
                    const selectedFile = event.target.files?.[0];
                    onChange(selectedFile);
                  }}
                />
              </FormControl>
              <FormMessage />
              {value ? <p className="text-muted-foreground text-xs">Selected: {value.name}</p> : null}
            </FormItem>
          )}
        />

        {error ? <p className="text-sm text-red-600">{error}</p> : null}

        <Button type="submit" className="bg-[#2563eb] hover:bg-[#1d4ed8]" disabled={submitting}>
          {submitting ? "Saving..." : "Create Document"}
        </Button>
      </form>
    </Form>
  );
}
