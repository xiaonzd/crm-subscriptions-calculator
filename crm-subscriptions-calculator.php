<?php
/*
Plugin Name: CRM Subscriptions Calculator
Description: Dynamic pricing for CRM subscriptions (monthly/annual) with custom options.
Version: 1.0
Author: Aloha Business & Software Solutions
*/

function crm_pricing_enqueue_scripts() {

    wp_enqueue_script('crm-config', plugin_dir_url(__FILE__) . 'assets/js/config.js', [], null, true);
    wp_enqueue_script('crm-helpers', plugin_dir_url(__FILE__) . 'assets/js/helpers.js', [], null, true);
    wp_enqueue_script('crm-engine', plugin_dir_url(__FILE__) . 'assets/js/pricing-engine.js', [], null, true);
    wp_enqueue_script('crm-init', plugin_dir_url(__FILE__) . 'assets/js/init.js', [], null, true);

    wp_enqueue_style('crm-style', plugin_dir_url(__FILE__) . 'assets/css/styles.css');
}

add_action('wp_enqueue_scripts', 'crm_pricing_enqueue_scripts');