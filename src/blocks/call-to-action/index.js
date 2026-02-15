/**
 * Call to Action Block
 */
import { registerBlockType } from "@wordpress/blocks";
import Edit from "./Edit";
import Save from "./Save";
import metadata from "./block.json";

// Register the block
registerBlockType(metadata.name, {
  edit: Edit,
  save: Save,
});
