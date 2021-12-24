<?php

if(!function_exists('contest_gal1ery_users_upload')){

    function contest_gal1ery_users_upload($atts){

        // PLUGIN VERSION CHECK HERE
        contest_gal1ery_db_check();

        if(is_admin()){
            return '';
        }

        extract( shortcode_atts( array(
            'id' => ''
        ), $atts ) );
        $galeryID = trim(trim($atts['id']));

        $wp_upload_dir = wp_upload_dir();
        $optionsFile = $wp_upload_dir['basedir'].'/contest-gallery/gallery-id-'.$galeryID.'/json/'.$galeryID.'-options.json';

        global $wp_version;
        $sanitize_textarea_field = ($wp_version<4.7) ? 'sanitize_text_field' : 'sanitize_textarea_field';
        if(file_exists($optionsFile)){

            // PLUGIN VERSION CHECK HERE --- END

            wp_enqueue_script( 'jquery-ui-dialog' );
            wp_enqueue_script( 'jquery-ui-datepicker' );
            wp_enqueue_style( 'cg_contest_style',  plugins_url('/../v10/v10-css/style.css', __FILE__), false, cg_get_version_for_scripts() );
            wp_enqueue_style( 'cg_datepicker_frontend',  plugins_url('/../v10/v10-css/cg_datepicker_frontend.css', __FILE__), false, cg_get_version_for_scripts() );
            wp_enqueue_style( 'cg_v10_contest_gallery_form_style',  plugins_url('/../v10/v10-css/cg_gallery_form_style.css', __FILE__), false, cg_get_version_for_scripts() );
            wp_enqueue_style( 'cg_v10_contest_gallery_registry_form_style',  plugins_url('/../v10/v10-css/cg_gallery_form_registry_style.css', __FILE__), false, cg_get_version_for_scripts() );
            wp_enqueue_style( 'cg_general_form_style', plugins_url('/../v10/v10-css/cg_general_form_style.css', __FILE__), false , cg_get_version_for_scripts() );
            wp_enqueue_script( 'cg_js_general_frontend', plugins_url( '/../v10/v10-js/general_frontend.js', __FILE__ ), array('jquery'), cg_get_version_for_scripts() );
            wp_enqueue_script( 'cg_js_upload_init_upload', plugins_url( '/../v10/v10-js/upload/init-upload.js', __FILE__ ), array('jquery'), cg_get_version_for_scripts() );
            wp_enqueue_script( 'cg_js_upload_users_upload', plugins_url( '/../v10/v10-js/upload/users_upload.js', __FILE__ ), array('jquery'), cg_get_version_for_scripts() );
            wp_enqueue_script( 'cg_gallery_form_upload_functions', plugins_url( '/../v10/v10-js/gallery/upload/functions.js', __FILE__ ), array('jquery'), cg_get_version_for_scripts());
            wp_enqueue_script( 'cg_v10_show_gallery_jquery_gallery_function_message_show_message', plugins_url( '/../v10/v10-js/gallery/function/message/message.js', __FILE__ ), array('jquery'), cg_get_version_for_scripts());
            wp_enqueue_script( 'cg_v10_show_gallery_jquery_gallery_function_general_tools', plugins_url( '/../v10/v10-js/gallery/function/general/tools.js', __FILE__ ), array('jquery'), cg_get_version_for_scripts());
            // cg_v10_show_gallery_jquery_gallery_dynamic_options take care of order, have to be bottom. Do not rename, because will be also used for gallery same name (if both shortcodes are on the site)
            wp_enqueue_script( 'cg_v10_show_gallery_jquery_gallery_dynamic_options', plugins_url( '/../v10/v10-js/gallery/dynamic-options.js', __FILE__ ), array('jquery'), cg_get_version_for_scripts() );

            ob_start();
            include(__DIR__.'/../v10/v10-frontend/user_upload/users-upload.php');
            $users_upload = ob_get_clean();

            //apply_filters('cg_filter_users_upload', $users_upload);
        }
        else{

            $usedShortcode = 'cg_users_upload';

            include(__DIR__.'/../prev10/information.php');

        }

        return $users_upload;

    }
}

?>