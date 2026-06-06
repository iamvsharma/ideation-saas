import { SaveContent } from "./content";

/**
 * Headless, pluggable auto-save transaction handler contract.
 * 
 * Allows users to inject custom backend database adapters, REST API endpoints, 
 * or offline storage mechanisms completely decoupled from the editor engine.
 */
export type AutoSaveHandler = (content: SaveContent) => Promise<void> | void;

export interface AutoSaveHandlerConfig {
  /**
   * Pluggable callback representing the asynchronous save transaction.
   * Receives extracted document HTML or JSON node hierarchy.
   */
  onSave: AutoSaveHandler;

  /**
   * Optional callback fired when the saving transaction resolves successfully.
   * Useful for showing dynamic "Saved" status badges in the toolbar header.
   */
  onSaveSuccess?: () => void;

  /**
   * Optional callback fired when the saving transaction catches an error.
   * Useful for triggering offline retries or showing network warning banners.
   */
  onSaveError?: (error: Error) => void;
}
