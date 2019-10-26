<?php

function cg_options_tabcontent_v10() {
    /* Register our stylesheet. */

    if(!empty($_GET['page'])){
        $check = $_GET['page'];
    }
    else{
        $check = '';
    }

    if ($check!='contest-gallery/index.php') {
        return;
    }

    wp_enqueue_style( 'cg_options_tabcontent_v10', plugins_url('/v10-admin/options/cg_options_tabcontent.css', __FILE__), false , '10.8.1' );
    wp_enqueue_style( 'cg_wp_styles_v10', plugins_url('/v10-css/wp-styles.css', __FILE__), false , '10.8.1' );
    wp_enqueue_style( 'cg_options_style_v10', plugins_url('/v10-css/cg_options_style.css', __FILE__), false , '10.8.1' );
    wp_enqueue_style( 'cg_main_menu_css', plugins_url('/v10-css/backend/cg_main_menu.css', __FILE__), false, '10.8.1' );

}

add_action('admin_enqueue_scripts', 'cg_options_tabcontent_v10' );


// AJAX Script für Check Admin Image Upload im Backend
// Achtung! Für Backend AJAX Calls ist der FrontEnd Aufbau nicht erforderlich, nur die Action muss registriert werden

add_action( 'wp_ajax_nopriv_cg_check_wp_admin_upload_v10', 'cg_check_wp_admin_upload_v10' );
add_action( 'wp_ajax_cg_check_wp_admin_upload_v10', 'cg_check_wp_admin_upload_v10' );

function cg_check_wp_admin_upload_v10(){

    global $wpdb;

    if ( defined( 'DOING_AJAX' ) && DOING_AJAX ) {

        require_once('v10-admin/gallery/wp-uploader.php');
        die();
    }
    else {
        exit();
    }

}

// AJAX Script für Check Admin Image Upload im Backend ---- ENDE


?>