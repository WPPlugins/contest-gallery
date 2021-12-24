<?php

if(!function_exists('contest_gal1ery_users_login')){

    function contest_gal1ery_users_login($atts){

        // PLUGIN VERSION CHECK HERE

        contest_gal1ery_db_check();

        if(is_admin()){
            return '';
        }

        // PLUGIN VERSION CHECK HERE --- END

        wp_enqueue_style( 'cg_contest_style',  plugins_url('/../v10/v10-css/style.css', __FILE__), false, cg_get_version_for_scripts() );
        ###PRO-END###
        wp_enqueue_style( 'cg_v10_contest_gallery_form_style',  plugins_url('/../v10/v10-css/cg_gallery_form_style.css', __FILE__), false, cg_get_version_for_scripts() );
        wp_enqueue_style( 'cg_v10_contest_gallery_registry_form_style',  plugins_url('/../v10/v10-css/cg_gallery_registry_form_style.css', __FILE__), false, cg_get_version_for_scripts() );
        wp_enqueue_style( 'cg_general_form_style', plugins_url('/../v10/v10-css/cg_general_form_style.css', __FILE__), false, cg_get_version_for_scripts() );
        wp_enqueue_script( 'cg_js_general_frontend', plugins_url( '/../v10/v10-js/general_frontend.js', __FILE__ ), array('jquery'), cg_get_version_for_scripts() );


        wp_enqueue_script( 'cg_login', plugins_url( '/../v10/v10-js/login/users-login.js', __FILE__ ), array('jquery'), cg_get_version_for_scripts() );
        wp_localize_script( 'cg_login', 'post_cg_login_wordpress_ajax_script_function_name', array(
            'cg_login_ajax_url' => admin_url( 'admin-ajax.php' )
        ));

        ob_start();
        include(__DIR__.'/../v10/v10-admin/users/frontend/login/users-login.php');
        $contest_gal1ery_users_login = ob_get_clean();

        //apply_filters( 'cg_filter_users_login', $contest_gal1ery_users_login );

        return $contest_gal1ery_users_login;

    }

}

?>