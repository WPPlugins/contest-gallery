<?php

if(!function_exists('contest_gal1ery_users_registry')){
    function contest_gal1ery_users_registry($atts){
        // PLUGIN VERSION CHECK HERE

        contest_gal1ery_db_check();

        if(is_admin()){
            return '';
        }

        // PLUGIN VERSION CHECK HERE --- END

        global $wp_version;
        $sanitize_textarea_field = ($wp_version<4.7) ? 'sanitize_text_field' : 'sanitize_textarea_field';
        wp_enqueue_style( 'cg_contest_style',  plugins_url('/../v10/v10-css/style.css', __FILE__), false, cg_get_version_for_scripts() );
        wp_enqueue_style( 'cg_general_form_style', plugins_url('/../v10/v10-css/cg_general_form_style.css', __FILE__), false , cg_get_version_for_scripts() );
        wp_enqueue_style( 'cg_v10_contest_gallery_form_style',  plugins_url('/../v10/v10-css/cg_gallery_form_style.css', __FILE__), false, cg_get_version_for_scripts() );
        wp_enqueue_style( 'cg_v10_contest_gallery_registry_form_style',  plugins_url('/../v10/v10-css/cg_gallery_registry_form_style.css', __FILE__), false, cg_get_version_for_scripts() );
        wp_enqueue_script( 'cg_js_general_frontend', plugins_url( '/../v10/v10-js/general_frontend.js', __FILE__ ), array('jquery'), cg_get_version_for_scripts() );
        wp_enqueue_script( 'cg_registry', plugins_url( '/../v10/v10-js/registry/users-registry.js', __FILE__ ), array('jquery'), cg_get_version_for_scripts() );

        // post_cg_registry is script name then!!!!!
        wp_localize_script( 'cg_registry', 'post_cg_registry_wordpress_ajax_script_function_name', array(
            'cg_registry_ajax_url' => admin_url( 'admin-ajax.php' )
        ));

        ob_start();
        include(__DIR__.'/../v10/v10-admin/users/frontend/registry/users-registry.php');
        $contest_gal1ery_users_registry = ob_get_clean();

        //apply_filters( 'cg_filter_users_registry', $contest_gal1ery_users_registry );

        return $contest_gal1ery_users_registry;

    }

}

?>