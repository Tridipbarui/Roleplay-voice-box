import type { CreatePersonaInput, Persona, UpdatePersonaInput } from "@/types";
import { apiClient, API_ENDPOINTS } from "./api";

export interface PersonaService {
  getPersonas(): Promise<Persona[]>;
  getPersonaById(personaId: string): Promise<Persona>;
  createPersona(input: CreatePersonaInput): Promise<Persona>;
  updatePersona(personaId: string, input: UpdatePersonaInput): Promise<Persona>;
  deletePersona(personaId: string): Promise<void>;
}

class PersonaApiService implements PersonaService {
  async getPersonas(): Promise<Persona[]> {
    const response = await apiClient.get<Persona[]>(API_ENDPOINTS.personas.list);
    return response.data;
  }

  async getPersonaById(personaId: string): Promise<Persona> {
    const response = await apiClient.get<Persona>(API_ENDPOINTS.personas.byId(personaId));
    return response.data;
  }

  async createPersona(input: CreatePersonaInput): Promise<Persona> {
    const response = await apiClient.post<Persona>(API_ENDPOINTS.personas.list, input);
    return response.data;
  }

  async updatePersona(personaId: string, input: UpdatePersonaInput): Promise<Persona> {
    const response = await apiClient.patch<Persona>(API_ENDPOINTS.personas.byId(personaId), input);
    return response.data;
  }

  async deletePersona(personaId: string): Promise<void> {
    await apiClient.delete(API_ENDPOINTS.personas.byId(personaId));
  }
}

export const personaService: PersonaService = new PersonaApiService();
