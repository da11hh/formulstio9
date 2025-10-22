import { db } from './db';
import { forms, formSubmissions, formTemplates, InsertForm, Form, InsertFormSubmission, FormSubmission, InsertFormTemplate, FormTemplate } from '@shared/schema';
import { eq, desc } from 'drizzle-orm';

export interface IStorage {
  // Forms
  getForms(): Promise<Form[]>;
  getFormById(id: string): Promise<Form | null>;
  createForm(form: InsertForm): Promise<Form>;
  updateForm(id: string, form: Partial<InsertForm>): Promise<Form>;
  deleteForm(id: string): Promise<void>;
  
  // Form Submissions
  getFormSubmissions(formId: string): Promise<FormSubmission[]>;
  createFormSubmission(submission: InsertFormSubmission): Promise<FormSubmission>;
  
  // Form Templates
  getFormTemplates(): Promise<FormTemplate[]>;
  getFormTemplateById(id: string): Promise<FormTemplate | null>;
  createFormTemplate(template: InsertFormTemplate): Promise<FormTemplate>;
}

export class DatabaseStorage implements IStorage {
  async getForms(): Promise<Form[]> {
    return await db.select().from(forms).orderBy(desc(forms.createdAt));
  }

  async getFormById(id: string): Promise<Form | null> {
    const result = await db.select().from(forms).where(eq(forms.id, id));
    return result[0] || null;
  }

  async createForm(form: InsertForm): Promise<Form> {
    const result = await db.insert(forms).values(form).returning();
    return result[0];
  }

  async updateForm(id: string, form: Partial<InsertForm>): Promise<Form> {
    const result = await db.update(forms)
      .set({ ...form, updatedAt: new Date() })
      .where(eq(forms.id, id))
      .returning();
    return result[0];
  }

  async deleteForm(id: string): Promise<void> {
    await db.delete(forms).where(eq(forms.id, id));
  }

  async getFormSubmissions(formId: string): Promise<FormSubmission[]> {
    return await db.select().from(formSubmissions)
      .where(eq(formSubmissions.formId, formId))
      .orderBy(desc(formSubmissions.createdAt));
  }

  async createFormSubmission(submission: InsertFormSubmission): Promise<FormSubmission> {
    const result = await db.insert(formSubmissions).values(submission).returning();
    return result[0];
  }

  async getFormTemplates(): Promise<FormTemplate[]> {
    return await db.select().from(formTemplates).orderBy(desc(formTemplates.createdAt));
  }

  async getFormTemplateById(id: string): Promise<FormTemplate | null> {
    const result = await db.select().from(formTemplates).where(eq(formTemplates.id, id));
    return result[0] || null;
  }

  async createFormTemplate(template: InsertFormTemplate): Promise<FormTemplate> {
    const result = await db.insert(formTemplates).values(template).returning();
    return result[0];
  }
}

export const storage = new DatabaseStorage();
