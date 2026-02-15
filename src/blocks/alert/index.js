/**
 * Alert Block
 */
import { registerBlockType } from "@wordpress/blocks";
import Edit from "./Edit";
import metadata from "./block.json";
import Save from "./Save";

// Register the block
registerBlockType(metadata.name, {
  edit: Edit,
  save: Save,
});
