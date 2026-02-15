/**
 * Call to Action Block
 */
import { registerBlockType } from "@wordpress/blocks";
import Edit from "./Edit.jsx";
import save from "./save.jsx";
import metadata from "./block.json";

// Register the block
registerBlockType(metadata.name, {
  edit: Edit,
  save,
});
