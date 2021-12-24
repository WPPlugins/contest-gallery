<?php

add_action( 'wp_ajax_nopriv_post_cg_login', 'post_cg_login' );
add_action( 'wp_ajax_post_cg_login', 'post_cg_login' );

if(!function_exists('post_cg_login')){

    function post_cg_login(){

        global $wpdb;

        if ( defined( 'DOING_AJAX' ) && DOING_AJAX ) {

            require_once(__DIR__.'/../v10/v10-admin/users/frontend/login/users-login-check-ajax.php');

            die();
        }
        else {
            exit();
        }
    }

}

###PRO###

// PRO version add google sign in user
add_action( 'wp_ajax_nopriv_post_cg_google_sign_in_add_user', 'post_cg_google_sign_in_add_user' );
add_action( 'wp_ajax_post_cg_google_sign_in_add_user', 'post_cg_google_sign_in_add_user' );
if(!function_exists('post_cg_google_sign_in_add_user')){

    function post_cg_google_sign_in_add_user() {

        global $wpdb;

        if ( defined( 'DOING_AJAX' ) && DOING_AJAX ) {

            include(__DIR__.'/../v10/v10-frontend/google/google-sign-in-add-user.php');
            exit();

        }
        else {
            exit();
        }
    }

}
// PRO version add google sign in user ---- END

// PRO version info recognized
add_action( 'wp_ajax_nopriv_post_cg_pro_version_info_recognized', 'post_cg_pro_version_info_recognized' );
add_action( 'wp_ajax_post_cg_pro_version_info_recognized', 'post_cg_pro_version_info_recognized' );

if(!function_exists('post_cg_pro_version_info_recognized')){

    function post_cg_pro_version_info_recognized() {

        if(!is_user_logged_in()){
            return;
        }

        global $wpdb;

        if ( defined( 'DOING_AJAX' ) && DOING_AJAX ) {

            include('v10/v10-admin/pro/pro-version-info-recognized.php');

            exit();
        }
        else {
            exit();
        }
    }

}
// PRO version info recognized ---- END


###PRO-END###
