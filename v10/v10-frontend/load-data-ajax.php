<?php
if(!defined('ABSPATH')){exit;}

$realGidsString = sanitize_text_field($_REQUEST['realGidsString']);
$cgPageUrl = sanitize_text_field($_REQUEST['cgPageUrl']);
//$galleryHashToCompare = cg_hash_function('---cngl1---', $cg1lHash);

$realGidsArray = explode(',',$realGidsString);

global $wpdb;

$tablename = $wpdb->prefix . "contest_gal1ery";
$tablenameOptions = $wpdb->prefix . "contest_gal1ery_options";
$tablenameComments = $wpdb->prefix . "contest_gal1ery_comments";
$tablename_f_input = $wpdb->prefix . "contest_gal1ery_f_input";
$tablename_f_output = $wpdb->prefix . "contest_gal1ery_f_output";
$tablename_pro_options = $wpdb->prefix . "contest_gal1ery_pro_options";
$tablename_options_visual = $wpdb->prefix . "contest_gal1ery_options_visual";
$tablenameEntries = $wpdb->prefix . "contest_gal1ery_entries";
$tablenameIP = $wpdb->prefix ."contest_gal1ery_ip";
$table_posts = $wpdb->prefix ."posts";
$tablename_categories = $wpdb->prefix . "contest_gal1ery_categories";

$wp_upload_dir = wp_upload_dir();
$upload_folder_url = $wp_upload_dir['baseurl']; // Pfad zum Bilderordner angeben

$wpNickname = '';

if(is_ssl()){
    if(strpos($upload_folder_url,'http://')===0){
        $upload_folder_url = str_replace( 'http://', 'https://', $upload_folder_url );
    }
}
else{
    if(strpos($upload_folder_url,'https://')===0){
        $upload_folder_url = str_replace( 'https://', 'http://', $upload_folder_url );
    }
}

$validGalleryIdLoaded = false;

foreach ($realGidsArray as $realGid) {
    $realGidArray = explode('-',$realGid);

    $galeryID = $realGidArray[0];
    $galeryID = intval($galeryID);

    if($galeryID==0){// then must be some sort of manipulation
        continue;
    }

    $is_frontend = true;// required for check-language, this file will be loaded in frontend only!

    $validGalleryIdLoaded = true;

    $galeryIDuser = $realGid;

    $isUserGallery = false;
    $isOnlyGalleryNoVoting = false;
    $isOnlyGalleryWinner = false;
    $isOnlyGalleryUser = false;


    if(strpos($galeryIDuser,'-')!==false){

        $galeryIDuserArray = explode('-',$galeryIDuser);

        if($galeryIDuserArray[1]!=='w' && $galeryIDuserArray[1]!=='u' && $galeryIDuserArray[1]!=='nv'){
            echo "Some sort of manipulation 786543532"; break;
        }else{
            $galeryIDuser = $galeryID.'-'.$galeryIDuserArray[1];
            if($galeryIDuserArray[1]==='w'){
                $isOnlyGalleryWinner = true;
                $galeryIDuser = $galeryID.'-w';
            }
            if($galeryIDuserArray[1]==='u'){
                $isOnlyGalleryUser = true;
                $isUserGallery = true;
                $galeryIDuser = $galeryID.'-u';
            }
            if($galeryIDuserArray[1]==='nv'){
                $isOnlyGalleryNoVoting = true;
                $galeryIDuser = $galeryID.'-nv';
            }
        }
    }else{
        $galeryIDuser = intval($galeryIDuser);
    }

    $jsonFile = $wp_upload_dir['basedir'].'/contest-gallery/gallery-id-'.$galeryID.'/json/'.$galeryID.'-options.json';
    $fp = fopen($jsonFile, 'r');
    $options = json_decode(fread($fp, filesize($jsonFile)),true);
    fclose($fp);

    $options = (!empty($options[$galeryIDuser])) ? $options[$galeryIDuser] : $options;

    $isFbLikeOnlyShareOn = false;

    if(isset($options['pro']['FbLikeOnlyShare'])){
        if($options['pro']['FbLikeOnlyShare']==1){
            $options['general']['FbLike'] = 1;
            $isFbLikeOnlyShareOn = true;
        }
    }

    $jsonImagesFile = $wp_upload_dir['basedir'].'/contest-gallery/gallery-id-'.$galeryID.'/json/'.$galeryID.'-images.json';
    $fp = fopen($jsonImagesFile, 'r');
    $jsonImages = json_decode(fread($fp,filesize($jsonImagesFile)),true);
    fclose($fp);

    $jsonImagesCount = count($jsonImages);

    $p_cgal1ery_db_version = get_option( "p_cgal1ery_db_version" );

    $is_user_logged_in = is_user_logged_in();

    $check = wp_create_nonce("check");
    $wpNickname = '';

    if($is_user_logged_in){
        $wpUserId = get_current_user_id();
    }
    else{
        $wpUserId=0;
    }

    $WpUserId = '';

    if(is_user_logged_in()){
        $WpUserId = get_current_user_id();
    }

    if($is_user_logged_in){$current_user = wp_get_current_user();$wpNickname = $current_user->display_name;}

    $userIP = cg_get_user_ip();
    $userIPtype = cg_get_user_ip_type();
    $userIPisPrivate = cg_check_if_ip_is_private($userIP);
    $userIPtypesArray = cg_available_ip_getter_types();


    if($options['general']['CheckLogin']==1 and ($options['general']['AllowRating']==1 or $options['general']['AllowRating']==2)){
        if($is_user_logged_in){$UserLoginCheck = 1;$current_user = wp_get_current_user();$wpNickname = $current_user->display_name;} // Allow only registered users to vote (Wordpress profile) wird dadurch aktiviert
        else{$UserLoginCheck=0;}//Allow only registered users to vote (Wordpress profile): wird dadurch deaktiviert
    }
    else{$UserLoginCheck=0;}


    $cgGalleryStyle = 'center-black';
    $cgCenterWhite = false;

    if(!empty($options['visual']['GalleryStyle'])){
        if($options['visual']['GalleryStyle']=='center-white'){
            $cgGalleryStyle='center-white';
            $cgCenterWhite=true;
        }
    }


    /*foreach ($realGidsArray as $galeryIDuser){
        include(__DIR__ ."/../../check-language.php");
        include('data/variables-javascript.php');
        include('data/check-language-javascript.php');

        $options = (!empty($options[$galeryIDuser])) ? $options[$galeryIDuser] : $options;
        $isModernOptions = (!empty($options[$galeryIDuser])) ? true : false;

    }*/

    $RatingVisibleForGalleryNoVoting = (!empty($options['general']['RatingVisibleForGalleryNoVoting'])) ? true : false;

    include(__DIR__ ."/../../check-language.php");

    include('data/variables-javascript.php');

    include('data/check-language-javascript.php');

    $options = (!empty($options[$galeryIDuser])) ? $options[$galeryIDuser] : $options;
    $isModernOptions = (!empty($options[$galeryIDuser])) ? true : false;

    if($options['general']['AllowRating']==1) {
        if(
                empty($isOnlyGalleryNoVoting) ||
                !empty($isOnlyGalleryNoVoting) && $RatingVisibleForGalleryNoVoting){
            include ('data/rating/configuration-five-star.php');
        }
    }

    if($options['general']['AllowRating']==2) {
        if(
                empty($isOnlyGalleryNoVoting) ||
                !empty($isOnlyGalleryNoVoting)  && $RatingVisibleForGalleryNoVoting
    ){
            include('data/rating/configuration-one-star.php');
        }
    }

    if(!empty($isOnlyGalleryUser)) {
        include('data/user-image-ids.php');
    }

    // Order of views will be determined

    $ThumbLookOrder = $options['general']['ThumbLookOrder'];
    $HeightLookOrder = $options['general']['HeightLookOrder'];
    $RowLookOrder = $options['general']['RowLookOrder'];
    $SliderLookOrder = $options['general']['SliderLookOrder'];
    $BlogLookOrder = (!empty($options['visual']['BlogLookOrder']) )? $options['visual']['BlogLookOrder'] : 5;

    $orderGalleries = array($SliderLookOrder =>'SliderLookOrder', $ThumbLookOrder =>'ThumbLookOrder', $HeightLookOrder => 'HeightLookOrder', $RowLookOrder => 'RowLookOrder', $BlogLookOrder => 'BlogLookOrder');

    ksort($orderGalleries);

    ?>
        <script data-cg-processing="true">
            var index = <?php echo json_encode($galeryIDuser) ?>;
            cgJsData[index].vars.orderGalleries = <?php echo json_encode($orderGalleries) ?>;
        </script>


    <?php

}

if(!$validGalleryIdLoaded){
    echo "no valid gallery ID could be loaded";
}

    ?>


