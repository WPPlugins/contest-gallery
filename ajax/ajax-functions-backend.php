<?php

// view control backend

add_action('wp_ajax_post_cg_gallery_view_control_backend', 'post_cg_gallery_view_control_backend');

if (!function_exists('post_cg_gallery_view_control_backend')) {
    function post_cg_gallery_view_control_backend()
    {

        contest_gal1ery_db_check();

        $cgVersion = cg_get_version_for_scripts();

        if (!empty($_POST['cgVersionScripts'])) {

            if ($cgVersion != $_POST['cgVersionScripts']) {
                echo 'newversion';// has to be done this way, with echo and exit, not return!
                exit();
            }

        } else if (empty($_POST['cgVersionScripts']) && !empty($_POST['cgGalleryFormSubmit'])) { // IMPORTANT that data is not saved when wrong data is send when updateting 109900

            echo "<div id='cgStepsNavigationTop' ></div>";
            echo "<div id='cgSortable' style='width:100%;text-align:center;'><h4>New gallery version detected please reload this page manually one more time</h4></div>";
            exit();

        }

        $isBackendCall = true;
        $isAjaxCall = true;
        $isAjaxGalleryCall = true;

        global $wp_version;
        $sanitize_textarea_field = ($wp_version < 4.7) ? 'sanitize_text_field' : 'sanitize_textarea_field';

        if (defined('DOING_AJAX') && DOING_AJAX) {

            $user = wp_get_current_user();

            if (
                is_super_admin($user->ID) ||
                in_array('administrator', (array)$user->roles) ||
                in_array('editor', (array)$user->roles) ||
                in_array('author', (array)$user->roles)
            ) {

                if (!empty($isBackendCall)) {

                    if (empty($_POST['cgGalleryHash'])) {
                        echo 0;
                        die;
                    } else {

                        $galleryHash = $_POST['cgGalleryHash'];
                        $galleryHashDecoded = wp_salt('auth') . '---cngl1---' . $_POST['cg_id'];
                        $galleryHashToCompare = md5($galleryHashDecoded);

                        if ($galleryHash != $galleryHashToCompare) {
                            echo 0;
                            die;
                        }

                    }

                }

                include(__DIR__.'/../v10/v10-admin/gallery/gallery.php');

            } else {
                echo "<h2>MISSINGRIGHTS<br>This area can be edited only as administrator, editor or author.</h2>";
                exit();
            }

            exit();
        } else {
            exit();
        }
    }
}

// view control backend ---- END

add_action('wp_ajax_post_cg_gallery_save_categories_changes', 'post_cg_gallery_save_categories_changes');

if (!function_exists('post_cg_gallery_save_categories_changes')) {
    function post_cg_gallery_save_categories_changes()
    {
        contest_gal1ery_db_check();

        $isBackendCall = true;
        $isAjaxCall = true;

	    if (defined('DOING_AJAX') && DOING_AJAX) {

            $user = wp_get_current_user();

            if (
                is_super_admin($user->ID) ||
                in_array('administrator', (array)$user->roles) ||
                in_array('editor', (array)$user->roles) ||
                in_array('author', (array)$user->roles)
            ) {
	            include(__DIR__.'/../v10/v10-admin/gallery/save-categories-changes.php');
            } else {
                echo "<div id='cgSaveCategoriesCouldNotBeChanged'><h2>MISSINGRIGHTS<br>This area can be edited only as administrator, editor or author.</h2></div>";
                exit();
            }

            exit();
        } else {
            exit();
        }
    }
}

add_action('wp_ajax_post_cg_change_invoice', 'post_cg_change_invoice');

if (!function_exists('post_cg_change_invoice')) {
    function post_cg_change_invoice()
    {
        contest_gal1ery_db_check();

        $isBackendCall = true;
        $isAjaxCall = true;

        $isAjaxCategoriesCall = true;

        global $wp_version;
        $sanitize_textarea_field = ($wp_version < 4.7) ? 'sanitize_text_field' : 'sanitize_textarea_field';


        if (defined('DOING_AJAX') && DOING_AJAX) {

            $user = wp_get_current_user();

            if (
                is_super_admin($user->ID) ||
                in_array('administrator', (array)$user->roles) ||
                in_array('editor', (array)$user->roles) ||
                in_array('author', (array)$user->roles)
            ) {
                include(__DIR__.'/../v10/v10-admin/ecommerce/change-invoice-processing.php');
            } else {
                echo "<div id='cgSaveCategoriesCouldNotBeChanged'><h2>MISSINGRIGHTS<br>This area can be edited only as administrator, editor or author.</h2></div>";
                exit();
            }

            exit();
        } else {
            exit();
        }
    }
}

// sort files

add_action('wp_ajax_post_cg_gallery_sort_files', 'post_cg_gallery_sort_files');

if (!function_exists('post_cg_gallery_sort_files')) {
    function post_cg_gallery_sort_files()
    {

        contest_gal1ery_db_check();

        $isBackendCall = true;
        $isAjaxCall = true;

        $isAjaxCategoriesCall = true;

        global $wp_version;
        $sanitize_textarea_field = ($wp_version < 4.7) ? 'sanitize_text_field' : 'sanitize_textarea_field';


        if (defined('DOING_AJAX') && DOING_AJAX) {

            $user = wp_get_current_user();

            if (
                is_super_admin($user->ID) ||
                in_array('administrator', (array)$user->roles) ||
                in_array('editor', (array)$user->roles) ||
                in_array('author', (array)$user->roles)
            ) {
                include(__DIR__.'/../v10/v10-admin/gallery/sort-gallery-files.php');
            } else {
                echo "<div id='cgSaveCategoriesCouldNotBeChanged'><h2>MISSINGRIGHTS<br>This area can be edited only as administrator, editor or author.</h2></div>";
                exit();
            }

            exit();
        } else {
            exit();
        }
    }
}
// sort files ---- END

// sort files
add_action('wp_ajax_post_cg_test_ecom_keys', 'post_cg_test_ecom_keys');
if (!function_exists('post_cg_test_ecom_keys')) {
    function post_cg_test_ecom_keys()
    {
        contest_gal1ery_db_check();

        if (defined('DOING_AJAX') && DOING_AJAX) {

            $user = wp_get_current_user();

            if (
                is_super_admin($user->ID) ||
                in_array('administrator', (array)$user->roles) ||
                in_array('editor', (array)$user->roles) ||
                in_array('author', (array)$user->roles)
            ) {

                $isTest = false;
                $cg_client = sanitize_text_field($_GET['cg_client']);
                $cg_secret = sanitize_text_field($_GET['cg_secret']);
                if(intval($_GET['cg_test_env'])==1){
                    $isTest = true;
                }

                if(empty($cg_secret)){// cause without secret an access token will be at least generated, but can not be used for further requests
                    $accessToken='error' ;
                }else{
                    $accessToken = cg_paypal_get_access_token($cg_client,$cg_secret,$isTest);
                }

                if($accessToken!='error' && $accessToken!='no-internet'){
                    echo '###cgkeytrue###';
                }else{
                    echo '###cgkeyfalse###';
                }

            } else {
                echo "<div id='cgSaveCategoriesCouldNotBeChanged'><h2>MISSINGRIGHTS<br>This area can be edited only as administrator, editor or author.</h2></div>";
                exit();
            }

            exit();
        } else {
            exit();
        }
    }
}
// sort files ---- END

// save json

add_action('wp_ajax_post_cg_shortcode_interval_conf', 'post_cg_shortcode_interval_conf');

if (!function_exists('post_cg_shortcode_interval_conf')) {
    function post_cg_shortcode_interval_conf()
    {
        contest_gal1ery_db_check();

        $isBackendCall = true;
        $isAjaxCall = true;

        $isAjaxCategoriesCall = true;

        global $wp_version;
        $sanitize_textarea_field = ($wp_version < 4.7) ? 'sanitize_text_field' : 'sanitize_textarea_field';

        if (defined('DOING_AJAX') && DOING_AJAX) {

            $user = wp_get_current_user();

            if (
                is_super_admin($user->ID) ||
                in_array('administrator', (array)$user->roles) ||
                in_array('editor', (array)$user->roles) ||
                in_array('author', (array)$user->roles)
            ) {

                include(__DIR__.'/../v10/v10-admin/gallery/save-shortcode-interval-conf.php');

            } else {
                echo "<div id='cgSaveCategoriesCouldNotBeChanged'><h2>MISSINGRIGHTS<br>This area can be edited only as administrator, editor or author.</h2></div>";
                exit();
            }

            exit();
        } else {
            exit();
        }
    }
}

// save json ---- END

// AJAX Script für set comment ---- ENDE


// show paypal transaction response

add_action('wp_ajax_post_cg_show_paypal_api_response', 'post_cg_show_paypal_api_response');

if (!function_exists('post_cg_show_paypal_api_response')) {
    function post_cg_show_paypal_api_response()
    {

        contest_gal1ery_db_check();

        $isBackendCall = true;
        $isAjaxCall = true;

        $isAjaxCategoriesCall = true;

        global $wp_version;
        $sanitize_textarea_field = ($wp_version < 4.7) ? 'sanitize_text_field' : 'sanitize_textarea_field';

        if (defined('DOING_AJAX') && DOING_AJAX) {
            $user = wp_get_current_user();
            if (
                is_super_admin($user->ID) ||
                in_array('administrator', (array)$user->roles) ||
                in_array('editor', (array)$user->roles) ||
                in_array('author', (array)$user->roles)
            ) {
                include(__DIR__.'/../v10/v10-admin/ecommerce/show-paypal-api-response.php');
            } else {
                echo "<div id='cgSaveCategoriesCouldNotBeChanged'><h2>MISSINGRIGHTS<br>This area can be edited only as administrator, editor or author.</h2></div>";
                exit();
            }
            exit();
        } else {
            exit();
        }
    }
}

// show paypal transaction response ---- END


// set for paypal sell
add_action( 'wp_ajax_post_cg_set_for_paypal_sell', 'post_cg_set_for_paypal_sell' );
if(!function_exists('post_cg_set_for_paypal_sell')){
    function post_cg_set_for_paypal_sell() {

	    // has to be unsanitized because of the url eventually configured by user
	    $AllUploadsUsedText = $_POST['cgSellContainer']['AllUploadsUsedText'];
        $_POST = cg1l_sanitize_post($_POST);
	    $_POST['cgSellContainer']['AllUploadsUsedText'] = $AllUploadsUsedText;

        contest_gal1ery_db_check();

        $isBackendCall = true;
        $isAjaxCall = true;

        $isAjaxCategoriesCall = true;

        global $wp_version;
        $sanitize_textarea_field = ($wp_version<4.7) ? 'sanitize_text_field' : 'sanitize_textarea_field';

        if ( defined( 'DOING_AJAX' ) && DOING_AJAX ) {

            $user = wp_get_current_user();

            if (
                is_super_admin($user->ID) ||
                in_array( 'administrator', (array) $user->roles ) ||
                in_array( 'editor', (array) $user->roles ) ||
                in_array( 'author', (array) $user->roles )
            ) {

                cg_ecommerce_sale_conf();

                die;

            }else{
                echo "MISSINGRIGHTS - This area can be edited only as administrator, editor or author.";
                exit();
            }

            exit();
        }
        else {
            exit();
        }
    }
}
// set for paypal sell --- END

// download paypal original source
add_action( 'wp_ajax_post_cg_download_original_source_for_ecommerce_sale', 'post_cg_download_original_source_for_ecommerce_sale' );
if(!function_exists('post_cg_download_original_source_for_ecommerce_sale')){
    function post_cg_download_original_source_for_ecommerce_sale() {

        $_POST = cg1l_sanitize_post($_POST);

        contest_gal1ery_db_check();

        $isBackendCall = true;
        $isAjaxCall = true;

        $isAjaxCategoriesCall = true;

        global $wp_version;
        $sanitize_textarea_field = ($wp_version<4.7) ? 'sanitize_text_field' : 'sanitize_textarea_field';

        if ( defined( 'DOING_AJAX' ) && DOING_AJAX ) {

            $user = wp_get_current_user();

            if (
                is_super_admin($user->ID) ||
                in_array( 'administrator', (array) $user->roles ) ||
                in_array( 'editor', (array) $user->roles ) ||
                in_array( 'author', (array) $user->roles )
            ) {

                cg_download_file_ecommerce_sale();

                die;

            }else{
                echo "MISSINGRIGHTS - This area can be edited only as administrator, editor or author.";
                exit();
            }

            exit();
        }
        else {
            exit();
        }
    }
}

// deactivate paypal sale
add_action( 'wp_ajax_post_cg_deactivate_ecommerce_sale', 'post_cg_deactivate_ecommerce_sale' );
if(!function_exists('post_cg_deactivate_ecommerce_sale')){
    function post_cg_deactivate_ecommerce_sale() {

        $_POST = cg1l_sanitize_post($_POST);

        contest_gal1ery_db_check();

        $isBackendCall = true;
        $isAjaxCall = true;

        $isAjaxCategoriesCall = true;

        global $wp_version;
        $sanitize_textarea_field = ($wp_version<4.7) ? 'sanitize_text_field' : 'sanitize_textarea_field';

        if ( defined( 'DOING_AJAX' ) && DOING_AJAX ) {

            $user = wp_get_current_user();

            if (
                is_super_admin($user->ID) ||
                in_array( 'administrator', (array) $user->roles ) ||
                in_array( 'editor', (array) $user->roles ) ||
                in_array( 'author', (array) $user->roles )
            ) {

                cg_deactivate_ecommerce_sale();

                die;

            }else{
                echo "MISSINGRIGHTS - This area can be edited only as administrator, editor or author.";
                exit();
            }

            exit();
        }
        else {
            exit();
        }
    }
}

// set for paypal sell
add_action( 'wp_ajax_post_cg_paypal_invoicing', 'post_cg_paypal_invoicing' );
if(!function_exists('post_cg_paypal_invoicing')){
    function post_cg_paypal_invoicing() {

        $_POST = cg1l_sanitize_post($_POST);

        contest_gal1ery_db_check();

        $isBackendCall = true;
        $isAjaxCall = true;

        $isAjaxCategoriesCall = true;

        global $wp_version;
        $sanitize_textarea_field = ($wp_version<4.7) ? 'sanitize_text_field' : 'sanitize_textarea_field';

        if ( defined( 'DOING_AJAX' ) && DOING_AJAX ) {

            $user = wp_get_current_user();

            if (
                is_super_admin($user->ID) ||
                in_array( 'administrator', (array) $user->roles ) ||
                in_array( 'editor', (array) $user->roles ) ||
                in_array( 'author', (array) $user->roles )
            ) {

                cg_get_paypal_data();

                die;

            }else{
                echo "MISSINGRIGHTS - This area can be edited only as administrator, editor or author.";
                exit();
            }

            exit();
        }
        else {
            exit();
        }
    }
}
// set for paypal sell --- END

// check nickname
add_action( 'wp_ajax_post_cg_check_nickname_edit_profile', 'post_cg_check_nickname_edit_profile' );
if(!function_exists('post_cg_check_nickname_edit_profile')){
    function post_cg_check_nickname_edit_profile() {

        $_POST = cg1l_sanitize_post($_POST);
        contest_gal1ery_db_check();

        $isBackendCall = true;
        $isAjaxCall = true;

        global $wp_version;
        $sanitize_textarea_field = ($wp_version<4.7) ? 'sanitize_text_field' : 'sanitize_textarea_field';

        if ( defined( 'DOING_AJAX' ) && DOING_AJAX ) {

            $user = wp_get_current_user();

            $hasUserGroupAllowedToEdit = cgHasUserGroupAllowedToEdit($user);

            if($hasUserGroupAllowedToEdit){

                $nickname = sanitize_text_field($_POST['nickname']);
                $cg_user_id = absint($_POST['cg_user_id']);

                global $wpdb;

                $table_usermeta = $wpdb->prefix . "usermeta";
                $user_id_check = $wpdb->get_var($wpdb->prepare("SELECT user_id FROM $table_usermeta WHERE meta_key = 'nickname' AND meta_value = %s",[$nickname]));

                if(!empty($user_id_check) AND $cg_user_id != $user_id_check){
                    echo 'nickname-exists';
                    die;
                }else{
                    echo 'nickname-not-exists';
                    die;
                }

            }else{
                echo 'do-nothing';die;
            }

      }else{
            echo 'do-nothing';die;
      }

    }
}
// check nickname --- END

// add contest gallery user profile image
add_action( 'wp_ajax_post_cg_backend_image_upload', 'post_cg_backend_image_upload' );
if(!function_exists('post_cg_backend_image_upload')){
    function post_cg_backend_image_upload() {

        global $wpdb;

        $tablename = $wpdb->base_prefix . "contest_gal1ery";

        $_POST = cg1l_sanitize_post($_POST);
        if(!empty($_FILES) AND !empty($_FILES['cg_input_image_upload_file']) AND !empty($_FILES['cg_input_image_upload_file']['tmp_name']) AND !empty($_FILES['cg_input_image_upload_file']['tmp_name'][0])){
            $_FILES = cg1l_sanitize_files($_FILES,'cg_input_image_upload_file',2100000);
        }

        $user = wp_get_current_user();
        $WpUserId  = absint($_POST['user_id']);

        $isAdministrator = false;

        if(is_super_admin($user->ID) || in_array( 'administrator', (array) $user->roles )){
            $isAdministrator = true;
        }

        if($user->ID != $WpUserId && $isAdministrator != true){// another user or not administrator user can't edit profile image
            return;
        }

        if(!empty($_POST['cg_input_image_upload_file_to_delete_wp_id'])){// then image must be removed!
            $WpProfileImage = $wpdb->get_row($wpdb->prepare("SELECT WpUpload, WpUserId FROM $tablename WHERE WpUserId = %d && IsProfileImage = 1",[$WpUserId]));

            if($WpProfileImage->WpUserId == $user->ID){
                $wpdb->query($wpdb->prepare(
                    "
            DELETE FROM $tablename WHERE WpUserId = %d && IsProfileImage = %d 
        ",
                    $WpUserId, 1
                ));
                // source and database _posts table entry  will be deleted
                wp_delete_attachment($WpProfileImage->WpUpload);
            }
        }

        if(!empty($_FILES) AND !empty($_FILES['cg_input_image_upload_file']) AND !empty($_FILES['cg_input_image_upload_file']['tmp_name']) AND !empty($_FILES['cg_input_image_upload_file']['tmp_name'][0])){
                    cg_registry_add_profile_image('cg_input_image_upload_file',$WpUserId);
                }

    }
}
// add contest gallery user profile image --- END