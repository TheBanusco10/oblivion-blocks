<?php
/**
 * Plugin Name: Oblivion Blocks
 * Plugin URI: https://yoursite.com
 * Description: Custom Gutenberg blocks built with React
 * Version: 1.0.0
 * Author: Your Name
 * License: GPL-2.0+
 * Text Domain: oblivion-blocks
 */

// Exit if accessed directly
if (!defined('ABSPATH')) {
    exit;
}

// Define plugin constants
define('OBLIVION_BLOCKS_VERSION', '1.0.0');
define('OBLIVION_BLOCKS_PLUGIN_DIR', plugin_dir_path(__FILE__));
define('OBLIVION_BLOCKS_PLUGIN_URL', plugin_dir_url(__FILE__));

/**
 * Register custom block category
 */
function oblivion_blocks_register_category($categories) {
    return array_merge(
        $categories,
        [
            [
                'slug'  => 'oblivion-blocks',
                'title' => __('Oblivion Blocks', 'oblivion-blocks'),
                'icon'  => 'screenoptions',
            ],
        ]
    );
}
add_filter('block_categories_all', 'oblivion_blocks_register_category', 10, 1);

/**
 * Register all blocks
 */
function oblivion_blocks_register_blocks() {
    // Get all block directories
    $blocks_dir = OBLIVION_BLOCKS_PLUGIN_DIR . 'src/blocks/';
    
    if (!file_exists($blocks_dir)) {
        return;
    }
    
    $blocks = array_filter(glob($blocks_dir . '*'), 'is_dir');
    
    foreach ($blocks as $block) {
        $block_json = $block . '/block.json';
        
        if (file_exists($block_json)) {
            register_block_type($block);
        }
    }
}
add_action('init', 'oblivion_blocks_register_blocks');

/**
 * Enqueue block editor assets
 */
function oblivion_blocks_enqueue_editor_assets() {
    $asset_file = include(OBLIVION_BLOCKS_PLUGIN_DIR . 'build/index.asset.php');
    
    wp_enqueue_script(
        'oblivion-blocks-editor',
        OBLIVION_BLOCKS_PLUGIN_URL . 'build/index.js',
        $asset_file['dependencies'],
        $asset_file['version']
    );
    
    wp_enqueue_style(
        'oblivion-blocks-editor-style',
        OBLIVION_BLOCKS_PLUGIN_URL . 'build/index.css',
        array('wp-edit-blocks'),
        $asset_file['version']
    );
}
add_action('enqueue_block_editor_assets', 'oblivion_blocks_enqueue_editor_assets');

/**
 * Enqueue frontend assets
 */
function oblivion_blocks_enqueue_frontend_assets() {
    if (has_block('oblivion/alert') || has_block('oblivion/call-to-action')) {
        $asset_file = include(OBLIVION_BLOCKS_PLUGIN_DIR . 'build/index.asset.php');
        
        wp_enqueue_style(
            'oblivion-blocks-style',
            OBLIVION_BLOCKS_PLUGIN_URL . 'build/style-index.css',
            array(),
            $asset_file['version']
        );
    }
}
add_action('enqueue_block_assets', 'oblivion_blocks_enqueue_frontend_assets');
