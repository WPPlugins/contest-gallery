<?php
if(!defined('ABSPATH')){exit;}

$realGidsString = sanitize_text_field($_REQUEST['realGidsString']);
$cgPageUrl = sanitize_text_field($_REQUEST['cgPageUrl']);
//$galleryHashToCompare = cg_hash_function('---cngl1---', $cg1lHash);

$realGidsArray = explode(',',$realGidsString);

global $wpdb;

$tablename = $wpdb->prefix . "contest_gal1ery";
$table_usermeta = $wpdb->base_prefix . "usermeta";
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
$contest_gal1ery_options_input = $wpdb->prefix . "contest_gal1ery_options_input";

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
$fromCommentsWpUserIdsArray = [];
$nicknames = null;
$nicknamesArray = [];
$collectedWpUserIdsArray = [];
$profileImages = null;
$profileImagesArray = [];
$userProfileImageSrcChecked = false;
$userProfileImageSrc = '';
$isShowProfileImageForOneOfGalleries = false;
$isShowNicknameForOneOfGalleries = false;
// collect nicknames
$collectForNicknames = "";
$collectForProfileImages = "";
$isAllowCommentsForOneOfTheGalleries = false;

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
    $isOnlyUploadForm = false;


    if(strpos($galeryIDuser,'-')!==false){

        $galeryIDuserArray = explode('-',$galeryIDuser);

        if($galeryIDuserArray[1]!=='w' && $galeryIDuserArray[1]!=='u' && $galeryIDuserArray[1]!=='nv' && $galeryIDuserArray[1]!=='uf'){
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
            if($galeryIDuserArray[1]==='uf'){
                $isOnlyUploadForm = true;
                $galeryIDuser = $galeryID.'-uf';
            }
        }
    }else{
        $galeryIDuser = intval($galeryIDuser);
    }

    $jsonFile = $wp_upload_dir['basedir'].'/contest-gallery/gallery-id-'.$galeryID.'/json/'.$galeryID.'-options.json';
    $fp = fopen($jsonFile, 'r');
    $options = json_decode(fread($fp, filesize($jsonFile)),true);
    fclose($fp);

    if(!empty($isOnlyUploadForm)){
        // after options were saved, options array will be extended for other gallery ids
        $options =  (!empty($options[$galeryID])) ? $options[$galeryID] : $options;
    }else{
        // after options were saved, options array will be extended for other gallery ids
        $options = (!empty($options[$galeryIDuser])) ? $options[$galeryIDuser] : $options;
    }

    $isFbLikeOnlyShareOn = false;

    if(isset($options['pro']['FbLikeOnlyShare'])){
        if($options['pro']['FbLikeOnlyShare']==1){
            $options['general']['FbLike'] = 1;
            $isFbLikeOnlyShareOn = true;
        }
    }

    if(!empty($options['pro']['ShowNickname'])){
        $isShowNicknameForOneOfGalleries = true;
    }

    if(!empty($options['pro']['ShowProfileImage'])){
        $isShowProfileImageForOneOfGalleries = true;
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

    $wpUser = null;
    $WpUserId = '';

    if($is_user_logged_in){
        $WpUserId = get_current_user_id();
        $current_user = wp_get_current_user();
        $wpNickname = get_user_meta( $WpUserId, 'nickname');
        if(is_array($wpNickname)){
            $wpNickname = $wpNickname[0];
        }
    }

    $userIP = cg_get_user_ip();
    $userIPtype = cg_get_user_ip_type();
    $userIPisPrivate = cg_check_if_ip_is_private($userIP);
    $userIPtypesArray = cg_available_ip_getter_types();

    if(!empty($options['general']['AllowComments'])){
        $isAllowCommentsForOneOfTheGalleries = true;
        $fromCommentsWpUserIdsQueryResults = $wpdb->get_results( "SELECT DISTINCT WpUserId FROM $tablenameComments WHERE WpUserId > 0 AND GalleryID = $galeryID");
        foreach($fromCommentsWpUserIdsQueryResults as $row){
            if(empty($fromCommentsWpUserIdsArray[$row->WpUserId])){
                $fromCommentsWpUserIdsArray[$row->WpUserId] = $row->WpUserId;
            }
        }
    }

    // correction of old five star
    if($options['general']['AllowRating']==1){
        $options['general']['AllowRating']=15;
    }

    if($options['general']['CheckLogin']==1 and ($options['general']['AllowRating']==1 or $options['general']['AllowRating']==2 OR $options['general']['AllowRating']>=12)){
        if($is_user_logged_in){$UserLoginCheck = 1;} // Allow only registered users to vote (Wordpress profile) wird dadurch aktiviert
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

    // add WpUserId to images data if gallery before 14
    if(intval($options['general']['Version'])<14){
        if(!file_exists($wp_upload_dir['basedir'].'/contest-gallery/gallery-id-'.$galeryID.'/json/wp-user-ids-added.txt')){
            $imagesArray = json_decode(file_get_contents($wp_upload_dir['basedir'].'/contest-gallery/gallery-id-'.$galeryID.'/json/'.$galeryID.'-images.json'),true);
            $imagesFromLoggedInUsers = $wpdb->get_results( "SELECT id, WpUserId FROM $tablename WHERE WpUserId > 0 AND Active = 1 AND GalleryID = $galeryID");
            foreach($imagesFromLoggedInUsers as $image){
                if(!empty($imagesArray[$image->id])){
                    $imagesArray[$image->id]['WpUserId'] = $image->WpUserId;
                }
                if(file_exists($wp_upload_dir['basedir'].'/contest-gallery/gallery-id-'.$galeryID.'/json/image-data/image-data-'.$image->id.'.json')){
                    $imageArray = json_decode(file_get_contents($wp_upload_dir['basedir'].'/contest-gallery/gallery-id-'.$galeryID.'/json/image-data/image-data-'.$image->id.'.json'),true);
                    $imageArray['WpUserId']=$image->WpUserId;
                    file_put_contents($wp_upload_dir['basedir'].'/contest-gallery/gallery-id-'.$galeryID.'/json/image-data/image-data-'.$image->id.'.json',json_encode($imageArray));
                }
            }
            file_put_contents($wp_upload_dir['basedir'].'/contest-gallery/gallery-id-'.$galeryID.'/json/'.$galeryID.'-images.json',json_encode($imagesArray));
            file_put_contents($wp_upload_dir['basedir'].'/contest-gallery/gallery-id-'.$galeryID.'/json/wp-user-ids-added.txt','true');
        }
    }

    foreach($jsonImages as $image){
        if(!empty($image['WpUserId']) && empty($collectedWpUserIdsArray[$image['WpUserId']])){
            if($collectForNicknames==''){
                $collectForNicknames .= "user_id = ".$image['WpUserId'];
                $collectForProfileImages .= "WpUserId = ".$image['WpUserId'];
                $collectedWpUserIdsArray[$image['WpUserId']] = $image['WpUserId'];
            }else{
                $collectForNicknames .= " OR user_id = ".$image['WpUserId'];
                $collectForProfileImages .= " OR WpUserId = ".$image['WpUserId'];
                $collectedWpUserIdsArray[$image['WpUserId']] = $image['WpUserId'];
            }
        }
    }

    foreach($fromCommentsWpUserIdsArray as $wpUserId){
        if(empty($collectedWpUserIdsArray[$wpUserId])){
            if($collectForNicknames==''){
                $collectForNicknames .= "user_id = ".$wpUserId;
                $collectForProfileImages .= "WpUserId = ".$wpUserId;
                $collectedWpUserIdsArray[$wpUserId] = $wpUserId;
            }else{
                $collectForNicknames .= " OR user_id = ".$wpUserId;
                $collectForProfileImages .= " OR WpUserId = ".$wpUserId;
                $collectedWpUserIdsArray[$wpUserId] = $wpUserId;
            }
        }
    }

    $RatingVisibleForGalleryNoVoting = (!empty($options['general']['RatingVisibleForGalleryNoVoting'])) ? true : false;

    include(__DIR__ ."/../../check-language.php");

    $UploadedUserFilesAmount = 0;
    $CookieId = '';

    if(!empty($options['pro']['RegUserUploadOnly'])){
        if($options['pro']['RegUserUploadOnly']==1 && !empty($options['pro']['RegUserMaxUpload']) && is_user_logged_in()==true){
            $UploadedUserFilesAmount = $wpdb->get_var("SELECT COUNT(*) FROM $tablename WHERE WpUserId = '$WpUserId' and GalleryID = '$galeryID'");
        }else if($options['pro']['RegUserUploadOnly']==2 && !empty($options['pro']['RegUserMaxUpload'])){
            if(isset($_COOKIE['contest-gal1ery-'.$galeryID.'-upload'])) {
                $CookieId = $_COOKIE['contest-gal1ery-'.$galeryID.'-upload'];
                $UploadedUserFilesAmount = $wpdb->get_var("SELECT COUNT(*) FROM $tablename WHERE CookieId = '$CookieId' and GalleryID = '$galeryID'");
            }else{
                $CookieId = "up".(md5(time().uniqid('cg',true)).time());
                $UploadedUserFilesAmount = 0;
            }
        }else if($options['pro']['RegUserUploadOnly']==3 && !empty($options['pro']['RegUserMaxUpload'])){
            $UploadedUserFilesAmount = $wpdb->get_var("SELECT COUNT(*) FROM $tablename WHERE IP = '$userIP' and GalleryID = '$galeryID'");
        }
    }

    $ShowFormAfterUpload = 0;

    if(!empty($isOnlyUploadForm)){
        $ShowFormAfterUpload = $wpdb->get_var( "SELECT ShowFormAfterUpload FROM $contest_gal1ery_options_input WHERE GalleryID='$galeryID'");
    }

    $isProVersion = false;
    $plugin_dir_path = plugin_dir_path(__FILE__);
    if(is_dir ($plugin_dir_path.'/../../../contest-gallery-pro')){
        $isProVersion = true;
    }

    // get Exif or MultipleFiles data in one query
    if(!empty($options['pro']['ShowExif'])){
        // default DEFAULT '' was added later at 21.08.2022 with update 18.0.0 to Exif field
        $queryData = $wpdb->get_results( "SELECT id, Exif, MultipleFiles FROM $tablename WHERE (GalleryID = '$galeryID' AND Active = '1' AND Exif != '' AND Exif != '0' AND Exif IS NOT NULL) OR (GalleryID = '$galeryID' AND Active = '1' AND MultipleFiles != '')");
    }else{
        // default DEFAULT '' was added later at 21.08.2022 with update 18.0.0 to Exif field
        $queryData = $wpdb->get_results( "SELECT id, MultipleFiles FROM $tablename WHERE GalleryID = '$galeryID' AND Active = '1' AND MultipleFiles != ''");
    }
    $queryDataArray = [];
    if(!empty($queryData)){
        foreach ($queryData as $rowObject){
            $queryDataArray[$rowObject->id] = [];
            if(!empty($rowObject->Exif)){$queryDataArray[$rowObject->id]['Exif'] = unserialize($rowObject->Exif);}
            if(!empty($rowObject->MultipleFiles)){$queryDataArray[$rowObject->id]['MultipleFiles'] = unserialize($rowObject->MultipleFiles);}
        }
    }

    include('data/variables-javascript.php');

    include('data/check-language-javascript.php');

    $options = (!empty($options[$galeryIDuser])) ? $options[$galeryIDuser] : $options;
    $isModernOptions = (!empty($options[$galeryIDuser])) ? true : false;

    if($options['general']['AllowRating']>=12  && empty($isOnlyUploadForm)) {
        if(
            empty($isOnlyGalleryNoVoting) ||
            !empty($isOnlyGalleryNoVoting) && $RatingVisibleForGalleryNoVoting
        )
        {
            include ('data/rating/configuration-five-star.php');
        }
    }

    if(($options['general']['AllowRating']==1 OR $options['general']['AllowRating']>=12)  && empty($isOnlyUploadForm)) {
        if(
            empty($isOnlyGalleryNoVoting) ||
            !empty($isOnlyGalleryNoVoting) && $RatingVisibleForGalleryNoVoting
        )
        {
            include ('data/rating/configuration-five-star.php');
        }
    }

    if($options['general']['AllowRating']==2 &&  empty($isOnlyUploadForm)) {
        if(
                empty($isOnlyGalleryNoVoting) ||
                !empty($isOnlyGalleryNoVoting)  && $RatingVisibleForGalleryNoVoting
        ){
            include('data/rating/configuration-one-star.php');
        }
    }

    if(!empty($isOnlyGalleryUser)  && empty($isOnlyUploadForm)) {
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

if((!empty($collectForNicknames) AND $isShowNicknameForOneOfGalleries) OR $isAllowCommentsForOneOfTheGalleries){
    $nicknames = $wpdb->get_results( "SELECT meta_value, user_id FROM $table_usermeta WHERE ($collectForNicknames) AND (meta_key = 'nickname')");
}

if($is_user_logged_in){
    $current_user_id = $current_user->ID;
    $nicknameCurrentUser = $wpdb->get_var( "SELECT meta_value FROM $table_usermeta WHERE (user_id = $current_user_id) AND (meta_key = 'nickname')");
    if(!empty($nicknameCurrentUser)){
        $nicknamesArray[$current_user_id] = $nicknameCurrentUser;
    }
}

if((!empty($nicknames) AND $isShowNicknameForOneOfGalleries) OR $isAllowCommentsForOneOfTheGalleries){
    foreach ($nicknames as $wpUser){
        $nicknamesArray[$wpUser->user_id] = $wpUser->meta_value;
    }
}

if($isShowProfileImageForOneOfGalleries OR $isAllowCommentsForOneOfTheGalleries){
    // collect not required here! simply all users with profile image can be get
    $profileImages = $wpdb->get_results( "SELECT WpUserId, WpUpload FROM $tablename WHERE IsProfileImage = '1' AND WpUserId >= '1'");
}

if((!empty($profileImages) AND $isShowProfileImageForOneOfGalleries) OR (!empty($profileImages) AND $isAllowCommentsForOneOfTheGalleries)){
    foreach ($profileImages as $image){
        $imgSrcLarge=wp_get_attachment_image_src($image->WpUpload, 'large');
        if(!empty($imgSrcLarge)){
            $imgSrcLarge=$imgSrcLarge[0];
            $profileImagesArray[$image->WpUserId] = $imgSrcLarge;
        }
    }
}

include('data/variables-javascript-general.php');

if(!$validGalleryIdLoaded){
    echo "no valid gallery ID could be loaded";
}

    ?>


