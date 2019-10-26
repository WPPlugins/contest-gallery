<?php
/*
Plugin Name: Contest Gallery
Description: Create a professional photo contest
Version: 10.8.1
Author: Contest Gallery
Author URI: http://www.contest-gallery.com/
Text Domain: contest-gallery
Domain Path: /languages
*/
/*error_reporting(E_ALL);
ini_set('display_errors', 'On');
ini_set('error_reporting', E_ALL);
error_reporting(E_STRICT);
define('WP_DEBUG',true);*/

/*define('WP_DEBUG', true);
define('WP_DEBUG_LOG', true);
define('WP_DEBUG_DISPLAY', false);*/
//exit( var_dump( $wpdb->last_query ) ); auch eine möglichkeit

// Query debug example
//$wpdb->show_errors(); //setting the Show or Display errors option to true
//$wpdb->query();
//$wpdb->print_error();

/*add_filter( 'avatar_defaults', 'wpb_new_gravatar' );
function wpb_new_gravatar ($avatar_defaults) {
    $myavatar = 'http://example.com/wp-content/uploads/2017/01/wpb-default-gravatar.png';
    $avatar_defaults[$myavatar] = "Default Gravatar";
    return $avatar_defaults;
}*/


if(!defined('ABSPATH')){exit;}

include('functions/general/create-empty-image-data.php');
include('functions/general/convert-values.php');
include('functions/frontend/cg-create-noscript-html.php');

if(!empty($_POST['contest_gal1ery_post_create_data_csv']) && !empty($_GET['edit_gallery']) && !empty($_GET['option_id']) && $_GET['page']=='contest-gallery/index.php'){

    if(is_admin() && ( ! defined( 'DOING_AJAX' ) || ! DOING_AJAX ) && $_GET['page']=='contest-gallery/index.php'){
        include_once( ABSPATH . 'wp-admin/includes/plugin.php' );
        if(is_plugin_active( 'contest-gallery/index.php' )==false){
            echo "Please contact site administrator if you see this, code 856";die;
        }

        include('v10/v10-admin/export/user_data.php');
        add_action('cg_user_data_csv_export','cg_user_data_csv_export');
        do_action('cg_user_data_csv_export');

        include('v10/v10-admin/export/controller.php');
        add_action('cg_remove_not_required_coded_csvs','cg_remove_not_required_coded_csvs');
        do_action('cg_remove_not_required_coded_csvs');

    }

}

if(!empty($_POST['cg_create_user_data_csv']) && !empty($_GET['users_management']) && !empty($_GET['option_id']) && $_GET['page']=='contest-gallery/index.php'){
    if(is_admin() && ( ! defined( 'DOING_AJAX' ) || ! DOING_AJAX ) && $_GET['page']=='contest-gallery/index.php'){

        include_once( ABSPATH . 'wp-admin/includes/plugin.php' );
        if(is_plugin_active( 'contest-gallery/index.php' )==false){
            echo "Please contact site administrator if you see this, code 857";die;
        }

        if(!empty($_POST['cg_create_user_data_csv_new_export'])){
            include('v10/v10-admin/export/user_data_registry_new_export.php');
            add_action('cg_user_data_registry_csv_new_export','cg_user_data_registry_csv_new_export');
            do_action('cg_user_data_registry_csv_new_export');
        }else{
            include('v10/v10-admin/export/user_data_registry.php');
            add_action('cg_user_data_registry_csv_export','cg_user_data_registry_csv_export');
            do_action('cg_user_data_registry_csv_export');
        }

        include('v10/v10-admin/export/controller.php');
        add_action('cg_remove_not_required_coded_csvs','cg_remove_not_required_coded_csvs');
        do_action('cg_remove_not_required_coded_csvs');

    }

}


//Create MySQL WP Table

// Register a new shortcode: [book]
add_shortcode( 'cg_gallery', 'contest_gal1ery_frontend_gallery' );
add_shortcode( 'cg_users_upload', 'contest_gal1ery_users_upload' );
add_shortcode( 'cg_mail_confirm', 'contest_gal1ery_check_confirmation_link' );// Achtung !!! Mail Confirm wird schon verwendet in users-upload-check

function contest_gal1ery_check_confirmation_link($atts){

    // PLUGIN VERSION CHECK HERE
    contest_gal1ery_db_check();

    extract( shortcode_atts( array(
        'id' => ''
    ), $atts ) );
    $galeryID = trim($atts['id']);

    $wp_upload_dir = wp_upload_dir();
    $optionsFile = $wp_upload_dir['basedir'].'/contest-gallery/gallery-id-'.$galeryID.'/json/'.$galeryID.'-options.json';

    ob_start();

    if(file_exists($optionsFile)){

        include('v10/v10-frontend/mail_confirm/mail_confirm_email_link.php');

    }
    else{

        include('prev10/prev10-frontend/mail_confirm/mail_confirm_email_link.php');

    }


    $mail_confirm = ob_get_clean();

    return $mail_confirm;

}

function contest_gal1ery_frontend_gallery($atts){

    // PLUGIN VERSION CHECK HERE

    contest_gal1ery_db_check();

    extract( shortcode_atts( array(
        'id' => ''
    ), $atts ) );
    $galeryID = trim($atts['id']);

    $frontend_gallery = '';

    $wp_upload_dir = wp_upload_dir();
    $optionsFile = $wp_upload_dir['basedir'].'/contest-gallery/gallery-id-'.$galeryID.'/json/'.$galeryID.'-options.json';

    if(file_exists($optionsFile)){

        $fp = fopen($optionsFile, 'r');
        $options =json_decode(fread($fp,filesize($optionsFile)),true);
        fclose($fp);
        include('v10/include-scripts-v10.php');

    }
    else{

        include('prev10/include-scripts-prev10.php');

    }

    return $frontend_gallery;

}


function contest_gal1ery_users_upload($atts){

    // PLUGIN VERSION CHECK HERE

    contest_gal1ery_db_check();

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
        wp_enqueue_style( 'cg_contest_style',  plugins_url('/v10/v10-css/style.css', __FILE__), false, '10.8.1' );
        wp_enqueue_style( 'cg_form_style', plugins_url('/v10/v10-css/cg_form_style.css', __FILE__), false , '10.8.1' );
        wp_enqueue_script( 'cg_js_upload_init_upload', plugins_url( '/v10/v10-js/upload/init-upload.js', __FILE__ ), array('jquery'), '10.8.1' );
        wp_enqueue_script( 'cg_js_upload_users_upload', plugins_url( '/v10/v10-js/upload/users_upload.js', __FILE__ ), array('jquery'), '10.8.1' );
        wp_enqueue_script( 'cg_v10_show_gallery_jquery_gallery_function_message_show_message', plugins_url( '/v10/v10-js/gallery/function/message/show-message.js', __FILE__ ), array('jquery'), '10.8.1');
        wp_enqueue_script( 'cg_v10_show_gallery_jquery_gallery_function_message_show_click_close_message', plugins_url( '/v10/v10-js/gallery/function/message/click-close-message.js', __FILE__ ), array('jquery'), '10.8.1');
        ob_start();
        include('v10/v10-frontend/user_upload/users-upload.php');
        $users_upload = ob_get_clean();

        //apply_filters('cg_filter_users_upload', $users_upload);
    }
    else{
        // PLUGIN VERSION CHECK HERE --- END
        wp_enqueue_script( 'jquery-ui-dialog' );
        wp_enqueue_style( 'cg_contest_style',  plugins_url('/prev10/prev10-css/style.css', __FILE__), false, '10.8.1' );
        wp_enqueue_style( 'cg_form_style', plugins_url('/prev10/prev10-css/cg_form_style.css', __FILE__), false , '10.8.1' );
        wp_enqueue_script( 'cg_js_upload_users_upload', plugins_url( '/prev10/prev10-js/users_upload.js', __FILE__ ), array('jquery'), '10.8.1' );

        ob_start();
        include('prev10/prev10-frontend/user_upload/users-upload.php');
        $users_upload = ob_get_clean();

        //apply_filters('cg_filter_users_upload', $users_upload);
    }


    return $users_upload;
}


include('functions/general/sql/contest-gallery-create-tables.php');

register_activation_hook( __FILE__, 'contest_gal1ery_db_check' );

include('functions/general/contest-gallery-db-version-check.php');


// Update DB


// Update DB - END







// Add a top level menu to wordpress

// page_title â€” The title of the page as shown in the <title> tags
// menu_title â€” The name of your menu displayed on the dashboard
// capability â€” Minimum capability required to view the menu
// menu_slug â€” Slug name to refer to the menu; should be a unique name
// function : Function to be called to display the page content for the item
// icon_url â€” URL to a custom image to use as the Menu icon
// position â€” Location in the menu order where it should appear

//create submenu items

// parent_slug : Slug name for the parent menu ( menu_slug previously defi ned)
// page_title : The title of the page as shown in the <title> tags
// menu_title : The name of your submenu displayed on the dashboard
// capability : Minimum capability required to view the submenu
// menu_slug : Slug name to refer to the submenu; should be a unique name
// function : Function to be called to display the page content for the item


/*

add_action( 'wp_enqueue_scripts', 'ajax_test_enqueue_scripts1' );
if(!function_exists('ajax_test_enqueue_scripts1')){
function ajax_test_enqueue_scripts1() {
	if( is_single() ) {
		wp_enqueue_style( 'love1', plugins_url( '/love1.css', __FILE__ ) );
	}

	wp_enqueue_script( 'cg_rate', plugins_url( '/cg_rate2.js', __FILE__ ), array('jquery'), '1.0', true );

	wp_localize_script( 'cg_rate', 'postlove1', array(
		'ajax_url1' => admin_url( 'admin-ajax.php' )
	));

}
}*/

// Register CSS



add_action( 'wp_ajax_nopriv_post_cg_rate_v10_oneStar', 'post_cg_rate_v10_oneStar' );
add_action( 'wp_ajax_post_cg_rate_v10_oneStar', 'post_cg_rate_v10_oneStar' );

function post_cg_rate_v10_oneStar() {

    global $wpdb;

    if ( defined( 'DOING_AJAX' ) && DOING_AJAX ) {

        require_once('v10/v10-frontend/data/rating/rate-picture-one-star.php');

        die();
    }
    else {
        exit();
    }
}

add_action( 'wp_ajax_nopriv_post_cg_rate_v10_fiveStar', 'post_cg_rate_v10_fiveStar' );
add_action( 'wp_ajax_post_cg_rate_v10_fiveStar', 'post_cg_rate_v10_fiveStar' );

function post_cg_rate_v10_fiveStar() {

    global $wpdb;

    if ( defined( 'DOING_AJAX' ) && DOING_AJAX ) {

        require_once('v10/v10-frontend/data/rating/rate-picture-five-star.php');

        die();
    }
    else {
        exit();
    }
}

// AJAX Script für rate picture ---- ENDE

// Add image gallery form upload

add_action( 'wp_ajax_nopriv_post_cg_gallery_form_upload', 'post_cg_gallery_form_upload' );
add_action( 'wp_ajax_post_cg_gallery_form_upload', 'post_cg_gallery_form_upload' );

function post_cg_gallery_form_upload() {

    global $wpdb;

    if ( defined( 'DOING_AJAX' ) && DOING_AJAX ) {

        include('v10/v10-frontend/user_upload/users-upload-check.php');

        die();
    }
    else {
        exit();
    }
}

// Add image gallery form upload ---- END



// AJAX Script für set comment ---- ENDE




// AJAX Script für set comment Slider ---- ENDE
/*
add_action( 'wp_ajax_nopriv_post_cg_set_comment_v10', 'post_cg_set_comment_v10' );
add_action( 'wp_ajax_post_cg_set_comment_v10', 'post_cg_set_comment_v10' );
function post_cg_set_comment_v10() {

	global $wpdb;

	if ( defined( 'DOING_AJAX' ) && DOING_AJAX ) {

		require_once('v10/v10-frontend/data/comment/set-comment-v10.php');
		die();

	}
	else {

		exit();
	}
}*/


// AJAX Script für set comment Slider ---- ENDE


// AJAX Script show comment Slider or out of Gallery





add_action( 'wp_ajax_nopriv_cg_show_set_comments_v10', 'cg_show_set_comments_v10' );
add_action( 'wp_ajax_cg_show_set_comments_v10', 'cg_show_set_comments_v10' );

function cg_show_set_comments_v10(){

    global $wpdb;

    if ( defined( 'DOING_AJAX' ) && DOING_AJAX ) {

        require_once('v10/v10-frontend/data/comment/show-set-comments-v10.php');
        die();

    }
    else {

        exit();
    }

}


// AJAX Script show comment Slider or out of Gallery ---- ENDE




// init languages

if(!function_exists('contest_gallery_init_languages')){
    function contest_gallery_init_languages() {

        $folderName = (basename(dirname(__FILE__))=='trunk') ? 'contest-gallery' :  basename(dirname(__FILE__)); // check if offline development
        load_plugin_textdomain( 'contest-gallery', false, $folderName . '/languages/' );

    }
}
add_action('plugins_loaded', 'contest_gallery_init_languages');


// init languages --- ENDE


// localize Scripts --- ENDE


add_action('admin_menu', 'contest_gallery_add_page');
if(!function_exists('contest_gallery_add_page')){
    function contest_gallery_add_page() {
        add_menu_page( 'Contest Gallery', 'Contest Gallery', 'edit_posts', __FILE__, 'contest_gallery_action', plugins_url('prev10/prev10-css/star_48_reduced.png', __FILE__ ));
    }
}


// WP Media Upload wird hier aktiviert!!!!!
if (is_admin ()){
    add_action ( 'admin_enqueue_scripts', 'wp_enqueue_media');
}
// WP Media Upload wird hier aktiviert!!!!! ---- ENDE





// Prüfen ob eingeloggt und welche Role
if(!function_exists('cg_remove_admin_bar_links')){

    function cg_remove_admin_bar_links() {
        global $wp_admin_bar, $current_user;

        if(in_array("contest_gallery_user",$current_user->roles)==true){
            $wp_admin_bar->remove_menu('wp-logo');          // Remove the WordPress logo
            $wp_admin_bar->remove_menu('about');            // Remove the about WordPress link
            $wp_admin_bar->remove_menu('wporg');            // Remove the WordPress.org link
            $wp_admin_bar->remove_menu('documentation');    // Remove the WordPress documentation link
            $wp_admin_bar->remove_menu('support-forums');   // Remove the support forums link
            $wp_admin_bar->remove_menu('feedback');         // Remove the feedback link
            $wp_admin_bar->remove_menu('site-name');        // Remove the site name menu
            $wp_admin_bar->remove_menu('view-site');        // Remove the view site link
            $wp_admin_bar->remove_menu('updates');          // Remove the updates link
            $wp_admin_bar->remove_menu('comments');         // Remove the comments link
            $wp_admin_bar->remove_menu('new-content');      // Remove the content link
            $wp_admin_bar->remove_menu('w3tc');             // If you use w3 total cache remove the performance link
            $wp_admin_bar->remove_menu('my-account');       // Remove the user details tab
            $wp_admin_bar->remove_menu('search');       // Remove the user details tab

            $AccountTitle = __("Account","contest-gallery");
            $LogoutTitle = __("Logout?","contest-gallery");

            $args = array(
                'id'    => 'contest_gallery_user_bar',
                'title' => "$AccountTitle: $current_user->display_name",
            );
            $wp_admin_bar->add_node($args);

            $args = array(
                'id'    => 'contest_gallery_user_bar_logout',
                'parent'    => 'contest_gallery_user_bar',
                'title' => $LogoutTitle,
                'href' => wp_logout_url(get_permalink())
            );
            $wp_admin_bar->add_node($args);       // Remove the user details tab
        }
    }

}
add_action( 'wp_before_admin_bar_render', 'cg_remove_admin_bar_links' );


// NOTE: Of course change 3 to the appropriate user ID
//$u = new WP_User( 106 );

// Remove role
//$u->remove_role( 'contest_gallery_user' );

// Add role
//$u->add_role( 'contest_gallery_user' );


// ----------------------------------------------------------- Pro Version Abschnitt ----------------------ENDE


//------------------------------------------------------------
// ----------------------------------------------------------- Hauptseite fÃ¼r hochgeladene Bilder ----------------------------------------------------------
//------------------------------------------------------------

include('functions/general/json-data/cg-json-single-view-order.php');
include('functions/general/json-data/cg-json-upload-form.php');
include('functions/general/json-data/cg-json-upload-form-info-data-files.php');
include('functions/general/sql/cg-copy-rating.php');
include('functions/general/sql/cg-copy-comments.php');
include('functions/general/cg-copy-pre7-gallery-images.php');
include('functions/general/cg-create-fb-sites.php');
include('functions/general/cg-create-exif-data.php');


add_action('cg_delete_files_and_folder','cg_delete_files_and_folder');

function cg_delete_files_and_folder($folderName){

    if(is_dir($folderName)){

        $folderContent = scandir($folderName);

        foreach ($folderContent as $item){
            if(is_file($folderName.'/'.$item)){
                unlink($folderName.'/'.$item);
            }
        }
        rmdir($folderName);

    }

}

include('prev10/include-functions-prev10.php');
include('v10/include-functions-v10.php');

if(!function_exists('contest_gallery_action')){


    function contest_gallery_action() {

        // PLUGIN VERSION CHECK HERE

        contest_gal1ery_db_check();

        global $wp_version;
        $sanitize_textarea_field = ($wp_version<4.7) ? 'sanitize_text_field' : 'sanitize_textarea_field';

        $cgProVersion = contest_gal1ery_key_check();
        if(!$cgProVersion){
            $cgProFalse = 'cg-pro-false';
            $cgProFalseContainer = 'cg-pro-false-container';
            $cgProFalseText = '<span class="cg-pro-false-text">(PRO)</span>';
            $cgProVersionLink = "<a href='https://www.contest-gallery.com/pro-version/' class='cg-get-pro-link' target='_blank'>Get PRO</a><br/>";

        }else{
            $cgProFalse = '';
            $cgProFalseText = '';
            $cgProFalseContainer = '';
            $cgProVersionLink = '';
        }

        //------------------------------------------------------------
        // ----------------------------------------------------------- Neue Galerie kreieren ----------------------------------------------------------
        //------------------------------------------------------------


        //wpmadd =(Damit keine neue Galerie kreiert wird wenn eine gerade kreiert wurde und bilder sofort hochgeladen wurden)
        if((!empty($_GET['cg_create']) OR !empty($_GET['cg_copy'])) AND !empty($_GET['edit_gallery']) AND empty($_GET['wpmadd'])){

            wp_enqueue_script( 'jquery-ui-sortable' );

            $dbVersion = intval(get_option( "p_cgal1ery_db_version" ));

            if(empty($dbVersion)){
                $dbVersion = 10;
            }

            //  $time_pre = microtime(true)*1000000;
            //   $time_pre = time();
            //   var_dump('time1');


            $uploadFolder = wp_upload_dir();
            if(!file_exists($uploadFolder['basedir'] . '/contest-gallery/cg-copying-gallery.txt')){
                require_once('v10/v10-admin/create-gallery.php');
            };

            // $time_post = microtime(true)*1000000;
            //   $time_post = time();
            //  $exec_time = ($time_post - $time_pre);
            //    var_dump('time');
            //var_dump($exec_time);

            if($dbVersion<10){

                wp_enqueue_script( 'gallery_admin_objects', plugins_url( '/prev10/prev10-js/gallery_admin_objects.js', __FILE__ ), array('jquery'), '10.8.1' );

                wp_enqueue_script( 'gallery_admin', plugins_url( '/prev10/prev10-js/gallery_admin.js', __FILE__ ), array('jquery'), '10.8.1' );

                wp_enqueue_script( 'cg_check_wp_admin_upload', plugins_url( '/prev10/prev10-js/cg_check_wp_admin_upload.js', __FILE__ ), array('jquery'), '10.8.1' );

                require_once('prev10/prev10-admin/gallery/gallery.php');
            }
            if($dbVersion>=10){

                wp_enqueue_style( 'cg_css_general_rotate_image', plugins_url('/v10/v10-css/general/cg_rotate_image.css', __FILE__), false, '10.8.1' );

                wp_enqueue_script( 'gallery_admin_objects', plugins_url( '/v10/v10-js/admin/gallery/gallery_admin_objects.js', __FILE__ ), array('jquery'), '10.8.1' );

                wp_enqueue_script( 'gallery_admin', plugins_url( '/v10/v10-js/admin/gallery/gallery_admin.js', __FILE__ ), array('jquery'), '10.8.1' );

                wp_enqueue_script( 'cg_check_wp_admin_upload_v10', plugins_url( '/v10/v10-js/admin/gallery/cg_check_wp_admin_upload.js', __FILE__ ), array('jquery'), '10.8.1' );

                wp_enqueue_style( 'cg_backend_gallery', plugins_url('/v10/v10-css/backend/cg_backend_gallery.css', __FILE__), false, '10.8.1' );

                require_once('v10/v10-admin/gallery/gallery.php');

            }

            return;

        }


        global $wpdb;
        $tablenameOptions = $wpdb->prefix . "contest_gal1ery_options";

        if(!empty($_GET['option_id'])){
            $gid = $_GET['option_id'];
            $dbVersion = intval($wpdb->get_var( "SELECT Version FROM $tablenameOptions WHERE id=$gid"));
        }



// ----------------------------------------------------------- Neue Galerie lÃ¶schen ----------------------------------------------------------
//------------------------------------------------------------

        if(!empty($_GET['option_id']) AND !empty($_GET['delete'])){

            wp_enqueue_script( 'cg_js_admin_main_menu', plugins_url( 'v10/v10-js/admin/main_menu.js', __FILE__ ), array('jquery'), '10.8.1' );


            require_once('delete-gallery.php');
            require_once('main-menu.php');

            return;

        }


//------------------------------------------------------------
// ----------------------------------------------------------- AuswahlmenÃ¼ zum Anzeigen und Erstellen von Galerien ----------------------------------------------------------
//------------------------------------------------------------

        if(empty($_GET['option_id']) and empty($_POST['option_id'])){
//require('css/style.php');
            wp_enqueue_script( 'cg_js_admin_main_menu', plugins_url( 'v10/v10-js/admin/main_menu.js', __FILE__ ), array('jquery'), '10.8.1' );

            //add_action( 'plugins_loaded', 'contest_gal1ery_db_check' );
            require_once('main-menu.php');

            require_once('prev10/prev10-admin/export/controller.php');
            add_action('cg_remove_not_required_coded_csvs','cg_remove_not_required_coded_csvs');
            do_action('cg_remove_not_required_coded_csvs');

            return;

        }


        if(empty($dbVersion)){
            require_once('prev10/include-conditions-prev10.php');
            return;

        }

        if(!empty($dbVersion)){

            if($dbVersion<10){
                require_once('prev10/include-conditions-prev10.php');
                return;

            }

            if($dbVersion>=10){
                require_once('v10/include-conditions-v10.php');
                return;
            }

        }






    }
}
?>