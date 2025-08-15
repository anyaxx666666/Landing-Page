import { type Contact, type InsertContact, type InsertUser, type User } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  createContact(contact: InsertContact): Promise<Contact>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private contacts: Map<string, Contact>;

  constructor() {
    this.users = new Map();
    this.contacts = new Map();
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.email === email,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { 
      ...insertUser, 
      id,
      targetScore: insertUser.targetScore || null,
      createdAt: new Date()
    };
    this.users.set(id, user);
    console.log('📊 Database: User created:', { id: user.id, email: user.email, firstName: user.firstName });
    return user;
  }

  async createContact(insertContact: InsertContact): Promise<Contact> {
    const id = randomUUID();
    const contact: Contact = {
      ...insertContact,
      id,
      targetScore: insertContact.targetScore || null,
      createdAt: new Date()
    };
    this.contacts.set(id, contact);
    console.log('📊 Database: Contact created:', { id: contact.id, name: contact.name, email: contact.email, message: contact.message.substring(0, 50) + '...' });
    return contact;
  }

  // Add method to view all data
  async getAllData() {
    console.log('📊 Database: All Users:', Array.from(this.users.values()));
    console.log('📊 Database: All Contacts:', Array.from(this.contacts.values()));
  }
}

export const storage = new MemStorage();
