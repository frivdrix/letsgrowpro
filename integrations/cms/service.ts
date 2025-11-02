import { items } from "@wix/data";
import { WixDataItem } from ".";


/**
 * Generic CRUD Service class for Wix Data collect
 * Provides type-safe CRUD operations with error h
 */
export class BaseCrudService {
  /**
   * Creates a new item in the collection
   * @param itemData - Data for the new item
   * @returns Promise<T> - The created item
   */
  static async create<T extends WixDataItem
    try {
      const result = await items.insert(collectionId, itemData
      return result as T;
    } catch (error) {
      console.error(`Error creating ${collectionId
      throw new Error(
        error instanceof Error ? error.message : 
      );
    }
  }

  /**
   * Retrieves all items from the collection



