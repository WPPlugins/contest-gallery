<?php
if(!defined('ABSPATH')){exit;}

// Aurufen von WP-Config hier notwendig
//include("../../../../wp-config.php");

// User ID �berpr�fung ob es die selbe ist
$CheckCheck = wp_create_nonce("check");

$check = (!empty($_POST['check'])) ? $_POST['check'] : '';
$sendUserMail = '';
$userMail = '';
$checkWpMail = '';

$isManipulated = false;

$Version = cg_get_version_for_scripts();

$CookieId='';

/*
echo "<pre>";
print_r($_POST);
echo "</pre>";

echo "<pre>";
print_r($_FILES);
echo "</pre>";

die;*/

/*echo "<pre>";
print_r($_FILES);
echo "</pre>";die;*/

$galeryID = intval($_POST['GalleryID']);
$galeryIDuser = $galeryID;

if(isset($_POST['galeryIDuser'])){
    $galeryIDuser = $_POST['galeryIDuser'];
}

$_POST = cg1l_sanitize_post($_POST);
$_FILES = cg1l_sanitize_files($_FILES, 'data',0,$galeryIDuser,$galeryID,true);

//$_FILES['data']['name'][0] = "fire-3792<script>95<script>1_1920.jpg";

if(empty($_POST["cg_upload_action"]) OR empty($_FILES["data"])){
    $isManipulated = true;
}else{
    global $wpdb;

    $tablenameOptions = $wpdb->prefix . "contest_gal1ery_options";
    $tablenameProOptions = $wpdb->prefix . "contest_gal1ery_pro_options";
    $tablename1 = $wpdb->prefix . "contest_gal1ery";

    $proOptions = $wpdb->get_row( "SELECT * FROM $tablenameProOptions WHERE GalleryID = '$galeryID'" );

    $RegUserUploadOnly = $proOptions->RegUserUploadOnly;
    $RegUserMaxUpload = $proOptions->RegUserMaxUpload;
    $UploadRequiresCookieMessage = $proOptions->UploadRequiresCookieMessage;

    $DataShare = ($proOptions->FbLikeNoShare==1) ? 'false' : 'true';
    $DataClass = ($proOptions->FbLikeOnlyShare==1) ? 'fb-share-button' : 'fb-like';
    $DataLayout = ($proOptions->FbLikeOnlyShare==1) ? 'button' : 'button_count';

    $CustomImageName = $proOptions->CustomImageName;
    $CustomImageNamePath = $proOptions->CustomImageNamePath;

    $WpUserName = '';
    $WpUserId = '';

    $is_user_logged_in = is_user_logged_in();

    if($is_user_logged_in){
        $wp_get_current_user = wp_get_current_user();
        $WpUserId = $wp_get_current_user->data->ID;
        $WpUserName = $wp_get_current_user->data->user_login;
    }

    if(!empty($RegUserUploadOnly)){

        $isCountCheckHasToBeDone = false;

        if($RegUserUploadOnly==1 && !empty($RegUserMaxUpload) && $is_user_logged_in==true){

            $isCountCheckHasToBeDone = true;
            $regUserUploadsCount = $wpdb->get_var("SELECT COUNT(*) FROM $tablename1 WHERE WpUserId = '$WpUserId' and GalleryID = '$galeryID'");

        }else if($RegUserUploadOnly==2 && !empty($RegUserMaxUpload)){

            if($RegUserUploadOnly==2){

                if(!isset($_COOKIE['contest-gal1ery-'.$galeryID.'-upload'])) {

                    echo $UploadRequiresCookieMessage;

                    ?>

                    <script data-cg-processing="true" data-cg-upload-cookie-requires="true">

                        var gid = <?php echo json_encode($galeryIDuser);?>;
                        cgJsData[gid].vars.upload.doneUploadFailed = true;
                        cgJsData[gid].vars.upload.failMessage = <?php echo json_encode($UploadRequiresCookieMessage);?>;

                    </script>

                    <?php
                    die;

                }else{
                    $CookieId = $_COOKIE['contest-gal1ery-'.$galeryID.'-upload'];
                }

            }

            $isCountCheckHasToBeDone = true;
            if(!empty($CookieId)){
                $regUserUploadsCount = $wpdb->get_var("SELECT COUNT(*) FROM $tablename1 WHERE CookieId = '$CookieId' and GalleryID = '$galeryID'");
            }else{
                $regUserUploadsCount = 0;
            }
        }else if($RegUserUploadOnly==3 && !empty($RegUserMaxUpload)){
            $isCountCheckHasToBeDone = true;
            $userIP = cg_get_user_ip();
            if(empty($userIP) OR $userIP == 'unknown'){
                ?>
                <script data-cg-processing="true">
                    var gid = <?php echo json_encode($galeryIDuser);?>;
                    cgJsData[gid].vars.upload.doneUploadFailed = true;
                    cgJsData[gid].vars.upload.failMessage = <?php echo json_encode("IP could not be identified, code 504. Please contact administrator.");?>;
                </script>
                <?php
                echo 'IP could not be identified, code 504. Please contact administrator.';
                die;
            }
            if(!empty($userIP)){
                $regUserUploadsCount = $wpdb->get_var("SELECT COUNT(*) FROM $tablename1 WHERE IP = '$userIP' and GalleryID = '$galeryID'");
            }else{
                $regUserUploadsCount = 0;
            }
        }

        if($isCountCheckHasToBeDone){
            $uploadedFilesCount = count($_FILES["data"]["name"]);
            $totalUserUploads = $regUserUploadsCount+$uploadedFilesCount;
            if($totalUserUploads>$RegUserMaxUpload){
                $isManipulated = true;
            }
        }
    }

}

if(!$isManipulated){

    global $wp_version;

    $sanitize_textarea_field = ($wp_version<4.7) ? 'sanitize_text_field' : 'sanitize_textarea_field';

    //echo "galeryID: $galeryID";

    $unix = time();
    $unixadd = $unix+2;

    $GalleryID = $galeryID;

    $uploadFolder = wp_upload_dir();

    //----------------------------Prove if user tries to reload ---------------->

    $tablename_f_input = $wpdb->prefix . "contest_gal1ery_f_input";
    $tablenameOptions = $wpdb->prefix . "contest_gal1ery_options";
    $tablename_options_visual = $wpdb->prefix . "contest_gal1ery_options_visual";
    $selectSQL1 = $wpdb->get_row( "SELECT * FROM $tablenameOptions WHERE id = '$galeryID'" );
    $optionsVisual = $wpdb->get_row( "SELECT * FROM $tablename_options_visual WHERE GalleryID = '$galeryID'" );
    $GalleryName = $selectSQL1->GalleryName;

    $tablenameentries = $wpdb->prefix . "contest_gal1ery_entries";
    $tablename_mail_confirmation = $wpdb->prefix . "contest_gal1ery_mail_confirmation";
    $tablename_mails_collected = $wpdb->prefix . "contest_gal1ery_mails_collected";
    $tablename_categories = $wpdb->prefix . "contest_gal1ery_categories";
    $table_posts = $wpdb->prefix."posts";
    $wpUsers = $wpdb->base_prefix . "users";

    // neue image Ids für Abfrage sammeln
    $collect = '';

    $formInputForFieldTitles = $wpdb->get_results( "SELECT id, Field_Content, Show_Slider FROM $tablename_f_input WHERE GalleryID = '$galeryID' ORDER BY Field_Order ASC" );

    $inputFieldTitlesArray = array();
    $inputFieldContentArray = array();
    $inputFieldsShowSlider = array();

    foreach($formInputForFieldTitles as $row){

        $inputFieldsShowSlider[$row->id] = $row->Show_Slider;

        $row->Field_Content = unserialize($row->Field_Content);
        $fieldTitle = $row->Field_Content["titel"];

        $inputFieldTitlesArray[$row->id] = $fieldTitle;
        $inputFieldContentArray[$row->id] = $row->Field_Content;

    }

    $wp_upload_dir = wp_upload_dir();

    $thumbSizesWp = array();
    $thumbSizesWp['thumbnail_size_w'] = get_option("thumbnail_size_w");
    $thumbSizesWp['medium_size_w'] = get_option("medium_size_w");
    $thumbSizesWp['large_size_w'] = get_option("large_size_w");

    $mailConfSettings = $wpdb->get_row( "SELECT * FROM $tablename_mail_confirmation WHERE GalleryID='$galeryID' ");
    $InformAdmin = $wpdb->get_var( "SELECT InformAdmin FROM $tablenameOptions WHERE id = '$galeryID'" );

    $tablenameemail = $wpdb->prefix . "contest_gal1ery_mail";
    $selectSQLemail = $wpdb->get_row( "SELECT * FROM $tablenameemail WHERE GalleryID = '$galeryID'" );

    add_action('contest_gal1ery_mail_image_activation', 'contest_gal1ery_mail_image_activation',3,6);

    include(plugin_dir_path(__FILE__).'mail_image_activation_function.php');

    $collectImageIDs = array();

    $checkCgMail = '';
    $cgMailChecked = false;
    $categoryId = 0;
    $processedFilesCounter = 0;

    // These files need to be included as dependencies when on the front end.
    require_once( ABSPATH . 'wp-admin/includes/image.php' );
    require_once( ABSPATH . 'wp-admin/includes/file.php' );
    require_once( ABSPATH . 'wp-admin/includes/media.php' );

    $ActivateBulkUpload = $selectSQL1->ActivateBulkUpload;
    $BulkUploadQuantity = $selectSQL1->BulkUploadQuantity;
    $InformUser = $selectSQL1->Inform;
    $ActivateUpload = $selectSQL1->ActivateUpload;
    $cgVersion = $selectSQL1->Version;
    $files = $_FILES["data"];
    $uploadQuantity = count($files["name"]);
    $fbContentArray = array();

    if(empty($BulkUploadQuantity)){
        $BulkUploadQuantity = 100;
    }


    if($ActivateBulkUpload==1 && $uploadQuantity > $BulkUploadQuantity){

        ?>

        <script data-cg-processing="true">


            var gid = <?php echo json_encode($galeryIDuser);?>;
            cgJsData[gid].vars.upload.doneUploadFailed = true;
            cgJsData[gid].vars.upload.failMessage = <?php echo json_encode("Please don't manipulate upload quantity.");?>;


        </script>

        <?php

        echo "Please don't manipulate upload quantity.";die;
    }

    if($ActivateBulkUpload==0 && $uploadQuantity > 1){

        ?>

        <script data-cg-processing="true">

            var gid = <?php echo json_encode($galeryIDuser);?>;
            cgJsData[gid].vars.upload.doneUploadFailed = true;
            cgJsData[gid].vars.upload.failMessage = <?php echo json_encode("Please don't manipulate upload quantity. Bulk upload deactivated.");?>;

        </script>

        <?php

        echo "Please don't manipulate upload quantity. Bulk upload deactivated.";die;

    }

    // validate send form first
    $form_input = [];
    if(!empty($_POST['form_input'])){
        $form_input = $_POST['form_input'];
    }

    // manipulation fields check of fields

    // 4 array numbers are one input field
    // 1 = fieldType
    // 2 = fieldId
    // 3 = fieldOrder
    // 4 = content
    $i = 1;
    $inputId = 0;
    $content = '';
    $fieldType = '';

    foreach($form_input as $key => $value){

        if(is_array($value)){
            $value = $value[$key];
        }

        if($i == 1){

            $fieldType = $value;

        }

        if($i == 2){

            $inputId = $value;

        }

        if($i == 4){

            $content = $value;

            if(!empty($inputFieldContentArray[$inputId]['mandatory'])){
                if($inputFieldContentArray[$inputId]['mandatory']=='on' && empty($content)){

                    ?>

                    <script data-cg-processing="true">


                        var gid = <?php echo json_encode($galeryIDuser);?>;
                        cgJsData[gid].vars.upload.doneUploadFailed = true;
                        cgJsData[gid].vars.upload.failMessage = <?php echo json_encode("Please don't manipulate the form. Field_Type: $fieldType , required manipulated");?>;


                    </script>

                    <?php

                    echo "Please don't manipulate the form. Field_Type: $fieldType , required manipulated";die;

                }
            }

            if($fieldType=='kf' OR $fieldType=='fbd'){
                $content = str_replace("\r","",$content);// then equal to html behaviour if maxlength was set in the textarea field
            }

            if(!empty($inputFieldContentArray[$inputId]['min-char'])){
                if(!empty($content) && strlen($content) < $inputFieldContentArray[$inputId]['min-char']){


                    ?>

                    <script data-cg-processing="true">


                        var gid = <?php echo json_encode($galeryIDuser);?>;
                        cgJsData[gid].vars.upload.doneUploadFailed = true;
                        cgJsData[gid].vars.upload.failMessage = <?php echo json_encode("Please do not manipulate the form. Field_Type: $fieldType , minimum characters manipulated");?>;


                    </script>

                    <?php


                    echo "Please do not manipulate the form. Field_Type: $fieldType , minimum characters manipulated";die;
                }
            }

            if(!empty($inputFieldContentArray[$inputId]['max-char'])){
                if(!empty($content) && strlen($content) > $inputFieldContentArray[$inputId]['max-char']){

                    ?>

                    <script data-cg-processing="true">

                        var gid = <?php echo json_encode($galeryIDuser);?>;
                        cgJsData[gid].vars.upload.doneUploadFailed = true;
                        cgJsData[gid].vars.upload.failMessage = <?php echo json_encode("Please do not manipulate the form. Field_Type: $fieldType , maximum characters manipulated");?>;

                    </script>

                    <?php


                    echo "Please do not manipulate the form. Field_Type: $fieldType , maximum characters manipulated";die;
                }
            }


        }

        // reset here
        if($i % 4 === 0){

            $i = 1;
            $inputId = 0;
            $content = '';
            $fieldType = '';

        }else{
            $i++;
        }

    }

    // manipulation fields check of fields --- END


    if(!empty($files['name']) && is_array($files["name"])){

        foreach ($files['name'] as $key => $value) {

            $keyFile = $key;
            $isNewProcessing = false;

            if (is_array($files['name'][$key])) {//new processing
                $isNewProcessing = true;
                $file = array(
                    'name' => $files['name'][$key][0],
                    'type' => $files['type'][$key][0],
                    'tmp_name' => $files['tmp_name'][$key][0],
                    'error' => $files['error'][$key][0],
                    'size' => $files['size'][$key][0]
                );
            }else{// old processing
                $file = array(
                    'name' => $files['name'][$key],
                    'type' => $files['type'][$key],
                    'tmp_name' => $files['tmp_name'][$key],
                    'error' => $files['error'][$key],
                    'size' => $files['size'][$key]
                );
            }

            $dateityp = false;
            $isAlternativeFileType = false;

            if(
                    $file["type"]=='image/jpeg' || $file["type"] == 'image/jpg' || $file["type"] == 'image/jpe' ||
                    //$file["type"]=='image/png' || $file["type"]=='image/gif' || $file["type"] == 'image/vnd.microsoft.icon' || $file["type"] == 'image/x-icon' // ico not allowed anymore since wp 6.0, status 02 Jul 2022
                    $file["type"]=='image/png' || $file["type"]=='image/gif'
            ){
            $dateityp = GetImageSize($file["tmp_name"]);
            }else{
                $isAlternativeFileType = true;
            }

            /*            $imageTypeArray = array
            (
                0=>'UNKNOWN',
                1=>'GIF',
                2=>'JPEG',
                3=>'PNG',
                4=>'SWF',
                5=>'PSD',
                6=>'BMP',
                7=>'TIFF_II',
                8=>'TIFF_MM',
                9=>'JPC',
                10=>'JP2',
                11=>'JPX',
                12=>'JB2',
                13=>'SWC',
                14=>'IFF',
                15=>'WBMP',
                16=>'XBM',
                17=>'ICO',
                18=>'COUNT'
            );*/

            if(
                    $file["type"]=='application/pdf' || $file["type"] == 'application/x-zip-compressed' ||
                    $file["type"]=='text/plain' || $file["type"] == 'application/msword' ||
                    $file["type"]=='application/vnd.openxmlformats-officedocument.wordprocessingml.document' || $file["type"] == 'application/vnd.ms-excel' ||
                    $file["type"]=='application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' || $file["type"] == 'text/csv' ||
                    $file["type"] == 'audio/mpeg' || $file["type"] == 'audio/x-m4a' ||
                    $file["type"] == 'audio/ogg' || $file["type"] == 'audio/wav' ||
                    $file["type"] == 'video/mp4' || $file["type"] == 'video/avi' || $file["type"] == 'video/x-ms-wmv' || $file["type"] == 'video/quicktime' || $file["type"] == 'video/webm' ||
                    $file["type"] == 'application/vnd.ms-powerpoint' || $file["type"] == 'application/vnd.openxmlformats-officedocument.presentationml.presentation'
            ){

            }else{

                if (empty($dateityp) || ($dateityp[2] != 1 && $dateityp[2] != 2 && $dateityp[2] != 3 && $dateityp[2] != 17)) {

                // File size wird als 0 ausgegeben wenn die hoch zu ladende Datei gr��er ist als Server erlaubt. File type und andere Infos dann auch nicht vorhanden.
                //   echo "Don't manipulate the upload: wrong file type or file size"; die;

                ?>

                <script data-cg-processing="true">
                    debugger

                    var gid = <?php echo json_encode($galeryIDuser);?>;
                    cgJsData[gid].vars.upload.doneUploadFailed = true;
                    cgJsData[gid].vars.upload.failMessage = <?php echo json_encode("Don't manipulate the upload: wrong file type");?>;

                </script>

                <?php

                echo "Don't manipulate the upload: wrong file type";

                die;

            }

            }


            $_FILES = array ("data" => $file);

            // example
/*            $CustomImageNamePathSelectedValuesArray = array(
                'GalleryId-ImageName','GalleryName-ImageName','WpUserId-ImageName','WpUserName-ImageName',
                'GalleryId-WpUserId-ImageName','GalleryId-WpUserName-ImageName',
                'GalleryName-WpUserId-ImageName','GalleryName-WpUserName-ImageName',
                'WpUserId-GalleryId-ImageName','WpUserId-GalleryName-ImageName',
                'WpUserName-GalleryId-ImageName','WpUserName-GalleryName-ImageName'
            );*/

            $CustomImageNamePathArrayValueToSet = '';

            if($CustomImageName==1){
                if(!empty($CustomImageNamePath)){
                    $CustomImageNamePathArray = explode('-',$CustomImageNamePath);

/*                    var_dump($CustomImageNamePathArray);
                    var_dump($GalleryName);
                    var_dump($WpUserId);*/

                    if(count($CustomImageNamePathArray)){
                        foreach($CustomImageNamePathArray as $CustomImageNamePathArrayValue){

                            if($CustomImageNamePathArrayValue=='GalleryId'){$CustomImageNamePathArrayValueToSet.=$galeryID.'-';}

                            if($CustomImageNamePathArrayValue=='GalleryName'){
                                if(!empty($GalleryName)){
                                    $CustomImageNamePathArrayValueToSet.=$GalleryName.'-';
                                }
                            }

                            if($CustomImageNamePathArrayValue=='WpUserId'){
                                if(!empty($WpUserId)){
                                    $CustomImageNamePathArrayValueToSet.=$WpUserId.'-';
                                }
                            }

                            if($CustomImageNamePathArrayValue=='WpUserName'){
                                if(!empty($WpUserName)){
                                    $CustomImageNamePathArrayValueToSet.=$WpUserName.'-';
                                }
                            }
                        }
                    }
                }
            }

            $_FILES['data']['name'] = $CustomImageNamePathArrayValueToSet.$_FILES['data']['name'];

            //var_dump($_FILES);
            foreach ($_FILES as $file => $array) {
                // $newupload = my_handle_attachment($file,$post_id);

                // Use the wordpress function to upload
                // test_upload_pdf corresponds to the position in the $_FILES array
                // 0 means the content is not associated with any other posts

                $time = date("Y-m-d H:i:s");

                $post_data = array(
                    'post_content' => "Contest Gallery ID-$galeryID $time"
                );

                $attach_id = media_handle_upload($file,0,$post_data);
                //  var_dump($attach_id);die;

                if ( is_wp_error( $attach_id ) ) {
                    //    echo "There was an error uploading the image. Please contact site administrator."; die;

                    ?>

                    <script data-cg-processing="true">

                        var gid = <?php echo json_encode($galeryIDuser);?>;
                        cgJsData[gid].vars.upload.doneUploadFailed = true;
                        cgJsData[gid].vars.upload.failMessage = <?php echo json_encode(esc_html( $attach_id->get_error_message() ));?>;

                    </script>

                    <?php


                    echo esc_html( $attach_id->get_error_message());


                    die;



                } else {
                    //echo "The image was uploaded successfully!";
                    //var_dump($attachment_id);
                }

            }

            //----------------------------Upload file and save in database ---------------->

            /*
            if ((isset(@$_POST['submit']) && @$_POST['submit']==true) AND $_FILES['date']['size'] <= 0) {
            echo "<strong>Sie haben kein Bild ausgew&auml;hlt zum Hochladen.</strong><br/><br/>";
            }*/

            if ($files['size'] > 0) {

                if(is_array($files['tmp_name'][$key])){// new processing
                    $tempname = $files['tmp_name'][$key][0];
                    $dateiname = strtolower($files['name'][$key][0]);
                    $dateigroesse = $files['size'][$key][0];
                    $type = $files['type'][$key][0];
                }else{// old processing
                    $tempname = $files['tmp_name'][$key];
                    $dateiname = strtolower($files['name'][$key]);
                    $dateigroesse = $files['size'][$key];
                    $type = $files['type'][$key];
                }

                $wp_image_info = $wpdb->get_row("SELECT * FROM $table_posts WHERE ID = '$attach_id'");
                $image_url = $wp_image_info->guid;
                $post_title = $wp_image_info->post_title;
                $post_type = $wp_image_info->post_mime_type;
                $wp_image_id = $wp_image_info->ID;

                // Notwendig: wird in convert-several-pics so verabeitet. Darf keine Sonderzeichen enthalten!
                $search = array(" ", "!", '"', "#", "$", "%", "&", "'", "(", ")", "*", "+", ",", "/", ":", ";", "=", "?", "@", "[","]","�");
                $post_title = str_replace($search,"_",$post_title);
                // var_dump($post_title); die;
                $dateiname = $post_title;

                $doNotProcess=0;

                if($post_type=="image/jpeg"){$post_type="jpg";$imageType="jpg";}
                else if($post_type=="image/png"){$post_type="png";$imageType="png";}
                else if($post_type=="image/gif"){$post_type="gif";$imageType="gif";}
                else if($post_type=="application/pdf"){$post_type="pdf";$imageType="pdf";}
                else if($post_type=="application/zip"){$post_type="zip";$imageType="zip";}
                else if($post_type=="text/plain"){$post_type="txt";$imageType="txt";}
                else if($post_type=="application/msword"){$post_type="doc";$imageType="doc";}
                else if($post_type=="application/vnd.openxmlformats-officedocument.wordprocessingml.document"){$post_type="docx";$imageType="docx";}
                else if($post_type=="application/vnd.ms-excel"){$post_type="xls";$imageType="xls";}
                else if($post_type=="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"){$post_type="xlsx";$imageType="xlsx";}
                else if($post_type=="text/csv"){$post_type="csv";$imageType="csv";}
                else if($post_type=="audio/mpeg" && $type=="audio/mpeg"){$post_type="mp3";$imageType="mp3";}
                else if($post_type=="audio/mpeg" && $type=="audio/x-m4a"){$post_type="m4a";$imageType="m4a";}
                else if($post_type=="audio/ogg"){$post_type="ogg";$imageType="ogg";}
                else if($post_type=="audio/wav"){$post_type="wav";$imageType="wav";}
                else if($post_type=="video/mp4"){$post_type="mp4";$imageType="mp4";}
                //else if($post_type=="video/avi"){$post_type="avi";$imageType="avi";}
                else if($post_type=="video/quicktime"){$post_type="mov";$imageType="mov";}
                else if($post_type=="video/webm"){$post_type="webm";$imageType="webm";}
                else if($post_type=="application/vnd.ms-powerpoint"){$post_type="ppt";$imageType="ppt";}
                else if($post_type=="application/vnd.openxmlformats-officedocument.presentationml.presentation"){$post_type="pptx";$imageType="pptx";}
                //else if($post_type=="video/x-ms-wmv"){$post_type="wmv";$imageType="wmv";}
                else{
                    $doNotProcess=1;
                }

                //echo "post_type $post_type<br>";
                $uploads = wp_upload_dir();

                $check = explode($uploads['baseurl'],$image_url);

                //echo $uploads['basedir'].$check[1].$post_title.".".$post_type;

                $filename = $uploads['basedir'].$check[1];

                //  var_dump($filename); die;
                //  var_dump($dateiname); die;

                //----------------------------Create Thumbs and Galery pics ---------------->

                //echo "yes<br>";


                // destination of the uploaded original image
                //$filename = $WPdestination . $unixadd . '_' . $dateiname.".".$imageType;

                $unix = time();
                $unixadd = $unix+2;

                //require(dirname(__FILE__) . "/../convert-several-pics.php");

                // if($cgVersion>=7){
                //list($current_width, $current_height) = getimagesize($filename);

                $current_width = 0;
                $current_height = 0;

                if(
                    $type != 'application/pdf' && $type != 'application/x-zip-compressed' &&
                    $type != 'text/plain' && $type != 'application/msword' &&
                    $type != 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' && $type != 'application/vnd.ms-excel' &&
                    $type != 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' && $type != 'text/csv' &&
                    $type != 'audio/mpeg' && $type != 'audio/x-m4a' &&
                    $type != 'audio/ogg' && $type != 'audio/wav' &&
                    $type != 'video/mp4' && $type != 'video/webm' && $type != 'video/avi' && $type != 'video/quicktime' && $type != 'video/x-ms-wmv' &&
                    $type != 'application/vnd.ms-powerpoint' && $type != 'application/vnd.openxmlformats-officedocument.presentationml.presentation'
                ){
                $imageInfoArray = wp_get_attachment_image_src($wp_image_id,'full');

                $current_width = $imageInfoArray[1];
                $current_height = $imageInfoArray[2];

                // in case of buggy image, can happen for some ico files, then get thumbnail sizes for width
                if($current_width=='0' || $current_width=='1' || $current_height=='0' || $current_height=='1'){
                    $imageInfoArray = wp_get_attachment_image_src($wp_image_id,'thumbnail');
                    $current_width = $imageInfoArray[1];
                    $current_height = $imageInfoArray[2];
                }
                }

                // }
                //  else{
                //    include(dirname(__FILE__) . "/../../../convert-several-pics.php");
                // }

                //----------------------------Create Thumbs and Galery pics END ----------------//

                //$wpdb->insert( $tablename1, array( 'id' => '', 'rowid' => "$nextId", 'Timestamp' => $unixadd, 'NamePic' => $dateiname, 'ImgType' => $imageType, 'CountC' => 0, 'CountR' => '', 'Rating' => '', 'GalleryID' => $galeryID, 'Active' => 0, 'Informed' => 0  ) );

                if(is_user_logged_in()){
                    $WpUserId = get_current_user_id();
                }
                else{
                    $WpUserId = '';
                }

                if(empty($userIP)){
                    $userIP = cg_get_user_ip();
                }

                // updating string after all the 0 at the end does not work. That is why version is not inserted there
                // default 0 to countr1-5 was added lately on 15.05.2020
                $wpdb->query( $wpdb->prepare(
                    "
					INSERT INTO $tablename1
					( id, rowid, Timestamp, NamePic,
					ImgType, CountC, CountR, Rating,
					GalleryID, Active, Informed, WpUpload, Width, Height, WpUserId, IP,
			        CountR1,CountR2,CountR3,CountR4,CountR5)
					VALUES ( %s,%s,%d,%s,
					%s,%d,%s,%s,
					%d,%s,%s,%s,%s,%s,%s,%s,
			        %d,%d,%d,%d,%d)
				",
                    '','',$unixadd,$dateiname,
                    $post_type,0,'','',
                    $galeryID,'','',$wp_image_id,$current_width,$current_height,$WpUserId,$userIP,
                    0,0,0,0,0
                ) );

                // Insert Upload Fields for pic if exists

                $nextId = $wpdb->get_var("SELECT id FROM $tablename1 WHERE Timestamp='$unixadd' AND NamePic='$dateiname'");

                if($ActivateUpload!=1){// otherwise will be created during activation
                    cg_create_exif_data_and_add_to_database($nextId,$wp_image_id);// then create only exif data for backend
                }

                if($collect==''){
                    $collect .= "$tablename1.id = $nextId";
                }else{
                    $collect .= " OR $tablename1.id = $nextId";
                }

                $CheckSet = '';

                if($RegUserUploadOnly==1){
                    $CheckSet = 'CheckLogin';
                }else if($RegUserUploadOnly==2){
                    $CheckSet = 'CheckCookie';
                }else if($RegUserUploadOnly==3){
                    $CheckSet = 'CheckIp';
                }

                // updating string after all the 0 at the end does not work at the top insert query. That is why version have to be inserted here
                $wpdb->update(
                    "$tablename1",
                    array('rowid' => $nextId,'Version' => $Version,'CookieId' => $CookieId,'CheckSet' => $CheckSet),
                    array('id' => $nextId),
                    array('%d','%s','%s','%s'),
                    array('%d')
                );

                // var_dump(9);
                // Sp�ter f�r Inform Image wichtig
                $collectImageIDs[] = $nextId;

                //      var_dump($_FILES);die;
                try{

                    $hasInputToProcess = false;

                    if($isNewProcessing){
                        if (!empty($_POST['form_input']) && !empty($_POST['form_input'][$keyFile])){
                            $hasInputToProcess = true;
                        }
                    }else{
                        $form_input = $_POST['form_input'];
                        if (!empty($_POST['form_input'])){
                            $hasInputToProcess = true;
                        }
                   }

                    if ($hasInputToProcess){

                        //	print_r($form_input);

                        //$form_input = sanitize_text_field(@$_POST['form_input']);
                        if($isNewProcessing){
                            $form_input = $_POST['form_input'][$keyFile];
                        }else{
                            $form_input = $_POST['form_input'];
                        }

/*
                        echo "<pre>";
                        print_r($form_input);
                        echo "</pre>";*/

                        $i=0;

                        $sendUserMail = '';

                        // 1. Feldtyp <<< Zur Bestimmung der Feldart f�r weitere Verarbeitung in der Datenbank, Admin etc.
                        // 2. Feldnummer <<<  Zur Bestimmung der Feldreihenfolge in Frontend und Admin.
                        // 3. Feldreihenfolge
                        // 4. Feldinhalt

                        foreach ($form_input as $key => $value) {
                            $i++;

                            // Short_Text Entries werden eingef�gt (Name, E-Mail)

                            if(!isset($ft)){
                                $ft = '';
                            }

                            if ($i==1 AND ($ft!='kf' or $ft!='fbd')){$ft = $value; continue;}

                            if ($i==2 AND ($ft=='nf' or $ft=='ef' or $ft=='se' or $ft=='url' or $ft=='sec' or $ft=='cb' or $ft=='fbt' or $ft=='dt')){$f_input_id = $value; continue;}

                            if ($i==3 AND ($ft=='nf' or $ft=='ef' or $ft=='se' or $ft=='url' or $ft=='sec' or $ft=='cb' or $ft=='fbt' or $ft=='dt')){
                                $field_order = $value;
                                $Checked = 0;
                                if($ft=='cb'){// check if hook was in or not!!!!
                                    $keyPlusOne = $key+1;
                                    if(!empty($form_input[$keyPlusOne])){
                                        if($form_input[$keyPlusOne]=='checked'){// then can go one time more and proccessed natural way.
                                            $Checked = 1;
                                            continue;
                                        }else{
                                            $i=4;//
                                            $value = 'not-checked';
                                        }
                                    }else{
                                        $i=4;//
                                        $value = 'not-checked';
                                    }
                                }else{
                                    continue;
                                }
                            }
                            if ($i==4 AND ($ft=='nf' or $ft=='ef' or $ft=='se' or $ft=='url' or $ft=='sec' or $ft=='cb' or $ft=='fbt' or $ft=='dt')){

                                //echo "<br>insert $ft<br>";
                                //echo "<br>f_input_id $f_input_id<br>";
                                //echo "<br>field_order $field_order<br>";

                                if(is_user_logged_in() && $ft=='ef'){
                                    global $current_user;
                                    get_currentuserinfo();
                                    $content = $current_user->user_email;
                                }
                                else{
                                    $content = $value;
                                }

                                $content = trim($content);
                                $content = stripslashes($content);
                                $content = sanitize_text_field($content);
                                $content = htmlspecialchars($content, ENT_QUOTES);

                                if($ft=='dt'){
                                    //$wpdb->insert( $tablenameentries, array( 'id' => '', 'pid' => $nextId, 'f_input_id' => $f_input_id, 'GalleryID' => $galeryID, "Field_Type" => 'text-f', 'Field_Order' => $field_order, 'Short_Text' => $content, 'Long_Text' => '') );


                                    /* $stringTest = 'YYYY.MM.DD';
                                                                    $stringTest = str_replace('YYYY','Y',$stringTest);
                                                                    $stringTest = str_replace('MM','m',$stringTest);
                                                                    $stringTest = str_replace('DD','d',$stringTest);

                                                                    var_dump($stringTest);
                                                                    $newDateTimeObject = DateTime::createFromFormat("Y.m.d H:i:s",'2020.26.06 00:00:00');
                                                                    var_dump($newDateTimeObject);*/


                                    $newDateTimeString = '0000-00-00 00:00:00';

                                    try {

                                        $dtFieldContent = $inputFieldContentArray[$f_input_id];
                                        $dtFormat = $dtFieldContent['format'];

                                        $dtFormat = str_replace('YYYY','Y',$dtFormat);
                                        $dtFormat = str_replace('MM','m',$dtFormat);
                                        $dtFormat = str_replace('DD','d',$dtFormat);

                                        $newDateTimeObject = DateTime::createFromFormat("$dtFormat H:i:s","$content 00:00:00");
                                        if(is_object($newDateTimeObject)){
                                            $newDateTimeString = $newDateTimeObject->format("Y-m-d H:i:s");
                                        }
                                    }catch (Exception $e) {

                                        $newDateTimeString = '0000-00-00 00:00:00';

                                    }

                                   // var_dump(11111);

                                    $wpdb->query( $wpdb->prepare(
                                        "
                                    INSERT INTO $tablenameentries
                                    ( id, pid, f_input_id, GalleryID, Field_Type, Field_Order, Short_Text, Long_Text, InputDate)
                                    VALUES ( %s,%d,%d,%d,%s,%d,%s,%s,%s )
                                ",
                                        '',$nextId,$f_input_id,$galeryID,'date-f',$field_order,'','',$newDateTimeString
                                    ) );

                                }

                                if($ft=='nf'){

                                    //$wpdb->insert( $tablenameentries, array( 'id' => '', 'pid' => $nextId, 'f_input_id' => $f_input_id, 'GalleryID' => $galeryID, "Field_Type" => 'text-f', 'Field_Order' => $field_order, 'Short_Text' => $content, 'Long_Text' => '') );

                                    $wpdb->query( $wpdb->prepare(
                                        "
                                    INSERT INTO $tablenameentries
                                    ( id, pid, f_input_id, GalleryID, Field_Type, Field_Order, Short_Text, Long_Text)
                                    VALUES ( %s,%d,%d,%d,%s,%d,%s,%s )
                                ",
                                        '',$nextId,$f_input_id,$galeryID,'text-f',$field_order,$content,''
                                    ) );

                                }

                                if($ft=='fbt'){
                                    //$wpdb->insert( $tablenameentries, array( 'id' => '', 'pid' => $nextId, 'f_input_id' => $f_input_id, 'GalleryID' => $galeryID, "Field_Type" => 'text-f', 'Field_Order' => $field_order, 'Short_Text' => $content, 'Long_Text' => '') );

                                    $wpdb->query( $wpdb->prepare(
                                        "
                                    INSERT INTO $tablenameentries
                                    ( id, pid, f_input_id, GalleryID, Field_Type, Field_Order, Short_Text, Long_Text)
                                    VALUES ( %s,%d,%d,%d,%s,%d,%s,%s )
                                ",
                                        '',$nextId,$f_input_id,$galeryID,'fbt-f',$field_order,$content,''
                                    ) );

                                }

                                if($ft=='fbt'){// for facebook page create
                                    if(empty($fbContentArray[$nextId])){$fbContentArray[$nextId] = array();}
                                    $fbContentArray[$nextId]['title'] = $content;
                                }

                                if($ft=='cb'){
                                    //$wpdb->insert( $tablenameentries, array( 'id' => '', 'pid' => $nextId, 'f_input_id' => $f_input_id, 'GalleryID' => $galeryID, "Field_Type" => 'text-f', 'Field_Order' => $field_order, 'Short_Text' => $content, 'Long_Text' => '') );

                                    // insert original checked field_content to show later!
                                    $content = $wpdb->get_var("SELECT Field_Content FROM $tablename_f_input WHERE id = $f_input_id");

                                    $wpdb->query( $wpdb->prepare(
                                        "
                                    INSERT INTO $tablenameentries
                                    ( id, pid, f_input_id, GalleryID, Field_Type, Field_Order, Short_Text, Long_Text, Checked)
                                    VALUES ( %s,%d,%d,%d,%s,%d,%s,%s,%d)
                                ",
                                        '',$nextId,$f_input_id,$galeryID,'check-f',$field_order,'',$content,$Checked
                                    ) );

                                }

                                if($ft=='url'){
                                    //$wpdb->insert( $tablenameentries, array( 'id' => '', 'pid' => $nextId, 'f_input_id' => $f_input_id, 'GalleryID' => $galeryID, "Field_Type" => 'text-f', 'Field_Order' => $field_order, 'Short_Text' => $content, 'Long_Text' => '') );

                                    $wpdb->query( $wpdb->prepare(
                                        "
                                    INSERT INTO $tablenameentries
                                    ( id, pid, f_input_id, GalleryID, Field_Type, Field_Order, Short_Text, Long_Text)
                                    VALUES ( %s,%d,%d,%d,%s,%d,%s,%s )
                                ",
                                        '',$nextId,$f_input_id,$galeryID,'url-f',$field_order,$content,''
                                    ) );

                                }

                                if($ft=='se'){

                                    //$wpdb->insert( $tablenameentries, array( 'id' => '', 'pid' => $nextId, 'f_input_id' => $f_input_id, 'GalleryID' => $galeryID, "Field_Type" => 'text-f', 'Field_Order' => $field_order, 'Short_Text' => $content, 'Long_Text' => '') );

                                    if($content=='0'){
                                        $content = '';
                                    }

                                    $wpdb->query( $wpdb->prepare(
                                        "
                                    INSERT INTO $tablenameentries
                                    ( id, pid, f_input_id, GalleryID, Field_Type, Field_Order, Short_Text, Long_Text)
                                    VALUES ( %s,%d,%d,%d,%s,%d,%s,%s )
                                ",
                                        '',$nextId,$f_input_id,$galeryID,'select-f',$field_order,$content,''
                                    ) );

                                }

                                if($ft=='sec'){

                                    //$wpdb->insert( $tablenameentries, array( 'id' => '', 'pid' => $nextId, 'f_input_id' => $f_input_id, 'GalleryID' => $galeryID, "Field_Type" => 'text-f', 'Field_Order' => $field_order, 'Short_Text' => $content, 'Long_Text' => '') );

                                    /*$wpdb->query( $wpdb->prepare(
                                        "
                                        INSERT INTO $tablenameentries
                                        ( id, pid, f_input_id, GalleryID, Field_Type, Field_Order, Short_Text, Long_Text)
                                        VALUES ( %s,%d,%d,%d,%s,%d,%s,%s )
                                    ",
                                        '',$nextId,$f_input_id,$galeryID,'select-f',$field_order,$content,''
                                    ) );*/

                                    //    var_dump($content);die;

                                    $categoryId = $content;

                                    $wpdb->update(
                                        "$tablename1",
                                        array('Category' => $content),
                                        array('id' => $nextId),
                                        array('%s'),
                                        array('%s')
                                    );


                                }

                                if($ft=='ef'){
                                    //$wpdb->insert( $tablenameentries, array( 'id' => '', 'pid' => $nextId, 'f_input_id' => $f_input_id, 'GalleryID' => $galeryID, "Field_Type" => 'email-f', 'Field_Order' => $field_order, 'Short_Text' => $content, 'Long_Text' => '') );

                                    $sendUserMail = strtolower($content);

                                    if($cgMailChecked==false){
                                        $ConfMailId = 0;

                                        // Update des haupttables mit WpUserId weiter unten
                                        $checkWpMail = $wpdb->get_row( "SELECT ID, user_email FROM $wpUsers WHERE user_email = '$sendUserMail'" );

                                        if(empty($checkWpMail)){
                                            $checkCgMail = $wpdb->get_row( "SELECT * FROM $tablename_mails_collected WHERE Mail = '$sendUserMail'" );

                                            if(!empty($checkCgMail)){
                                                if($checkCgMail->Confirmed==1){
                                                    $ConfMailId = $checkCgMail->id;
                                                }
                                            }
                                        }




                                        $cgMailChecked=true;
                                    }


                                    $wpdb->query( $wpdb->prepare(
                                        "
                                        INSERT INTO $tablenameentries
                                        ( id, pid, f_input_id, GalleryID, Field_Type, Field_Order, Short_Text, Long_Text,ConfMailId)
                                        VALUES ( %s,%d,%d,%d,%s,%d,%s,%s,%d )
                                    ",
                                        '',$nextId,$f_input_id,$galeryID,'email-f',$field_order,$content,'',$ConfMailId
                                    ) );


                                    if(!empty($checkWpMail)){

                                        $wpdb->update(
                                            "$tablename1",
                                            array('WpUserId' => $checkWpMail->ID),
                                            array('id' => $nextId),
                                            array('%d'),
                                            array('%d')
                                        );

                                    }

                                }

                                $ft=false;
                                $f_input_id=false;
                                $field_order=false;
                                $i=0;
                                continue;
                            }


                            // Short_Text Entries werden eingef�gt ---- ENDE

                            // Long Entries werden eingef�gt

                            if ($i==1 AND ($ft!='nf' or $ft!='ef' or $ft!='se' or $ft!='url' or $ft!='sec' or $ft!='cb' or $ft!='fbt' or $ft!='dt')){$ft = $value; continue;}

                            if ($i==2 AND ($ft=='kf' OR $ft == 'fbd')){$f_input_id = $value; continue;}

                            if ($i==3 AND ($ft=='kf' OR $ft == 'fbd')){$field_order = $value; continue;}

                            if ($i==4 AND ($ft=='kf' OR $ft == 'fbd')){

                                //echo "<br>insert $ft<br>";
                                //echo "<br>f_input_id $f_input_id<br>";
                                //echo "<br>field_order $field_order<br>";

                                $content = $value;

                                $content = stripslashes($content);
                                $content = $sanitize_textarea_field(htmlspecialchars($content, ENT_QUOTES));

                                //echo "<br>content $content<br>";

                                $fieldType = 'comment-f';

                                if($ft=='kf'){
                                    $fieldType = 'comment-f';
                                }
                                if($ft=='fbd'){
                                    $fieldType = 'fbd-f';
                                }

                                //$wpdb->insert( $tablenameentries, array( 'id' => '', 'pid' => $nextId, 'f_input_id' => $f_input_id, 'GalleryID' => $galeryID, "Field_Type" => 'comment-f', 'Field_Order' => $field_order, 'Short_Text' => '', 'Long_Text' => $content) );

                                $wpdb->query( $wpdb->prepare(
                                    "
					INSERT INTO $tablenameentries
					( id, pid, f_input_id, GalleryID, Field_Type, Field_Order, Short_Text, Long_Text)
					VALUES ( %s,%d,%d,%d,%s,%d,%s,%s )
				",
                                    '',$nextId,$f_input_id,$galeryID,$fieldType,$field_order,'',$content
                                ) );


                                if($fieldType=='fbd-f'){// for facebook page create
                                    if(empty($fbContentArray[$nextId])){$fbContentArray[$nextId] = array();}
                                    $fbContentArray[$nextId]['description'] = $content;
                                }

                                $ft=false;
                                $f_input_id=false;
                                $field_order=false;
                                $i=0;
                                continue;
                            }

                            // Long Entries werden eingef�gt ---- ENDE


                        }

                    }
                }catch(Exception $e){
                    print_r('form_input upload error. Please contact administrator.');die;
                    echo 'Exception abgefangen: ',  $e->getMessage(), "\n";
                }

                if(is_user_logged_in()==true){
                    $userData = $wpdb->get_row("SELECT user_email FROM $wpUsers WHERE ID = $WpUserId");
                    $userMail = $userData->user_email;
                    $displayName = get_user_meta( $WpUserId, 'nickname');
                }
                else{
                    $userMail = $sendUserMail;
                    $displayName = '';
                }


                // Activate and send e-mail

                //@$ActivateUpload = $wpdb->get_var( "SELECT ActivateUpload FROM $tablenameOptions WHERE ActivateUpload='1' and id = '$galeryID' " );

                if($ActivateUpload==1){

                    $wpdb->update(
                        "$tablename1",
                        array('Active' => '1'),
                        array('id' => $nextId),
                        array('%d'),
                        array('%d')
                    );

                    if(!empty($userMail) && $InformUser == 1){
                        include(plugin_dir_path(__FILE__).'mail_image_activation.php');
                    }

                }

                // create FB page
                $object = new stdClass();
                $object->id = $nextId;
                $object->Timestamp = $unixadd;
                $object->NamePic = $dateiname;
                $object->WpUpload = $wp_image_id;

                if(!empty($fbContentArray[$nextId])){
                    if(!empty($fbContentArray[$nextId]['title'])){
                        $blog_title = $fbContentArray[$nextId]['title'];
                    }
                    if(!empty($fbContentArray[$nextId]['description'])){
                        $blog_description = $fbContentArray[$nextId]['description'];
                    }
                }

                if(!$isAlternativeFileType && intval($selectSQL1->Version)<17){
                include(__DIR__.'/../../v10-admin/gallery/change-gallery/4_2_fb-creation.php');
                }

                // create FB page --- END

                $imageInfoEntriesData = $wpdb->get_results("SELECT id, f_input_id, Field_Type, Short_Text, Long_Text, InputDate FROM $tablenameentries WHERE pid = $nextId ORDER BY f_input_id ASC");

                $Field1IdGalleryView = $optionsVisual->Field1IdGalleryView;
                $Field2IdGalleryView = $optionsVisual->Field2IdGalleryView;

                $watermarkPositionId = $wpdb->get_var("SELECT id FROM $tablename_f_input WHERE GalleryID = $GalleryID AND WatermarkPosition != '' AND Active = 1");

                if(!empty($imageInfoEntriesData)){
                    $arrayInfoDataForImage = array();

                    foreach($imageInfoEntriesData as $row){

                        if($row->Field_Type == 'email-f'){// email-f
                            continue;
                        }

                        // then nothing to display in forontend!!!!
                        if($row->f_input_id != $Field1IdGalleryView && $row->f_input_id != $Field2IdGalleryView && $inputFieldsShowSlider[$row->f_input_id] != 1 && $row->f_input_id != $watermarkPositionId){
                            continue;
                        }

                        if(empty($arrayInfoDataForImage[$row->f_input_id])){
                            $arrayInfoDataForImage[$row->f_input_id] = array();
                        }

                        $arrayInfoDataForImage[$row->f_input_id]['field-type'] = $row->Field_Type;
                        $arrayInfoDataForImage[$row->f_input_id]['field-title'] = $inputFieldTitlesArray[$row->f_input_id];

                        if(!empty($row->Long_Text)){
                            $arrayInfoDataForImage[$row->f_input_id]['field-content'] = $row->Long_Text;
                        }else if($row->Field_Type == 'date-f'){

                            $newDateTimeString = '';

                            if(!empty($row->InputDate) && $row->InputDate!='0000-00-00 00:00:00'){

                                try {

                                    $dtFieldContent = $inputFieldContentArray[$row->f_input_id];
                                    $dtFormat = $dtFieldContent['format'];

                                    $dtFormat = str_replace('YYYY','Y',$dtFormat);
                                    $dtFormat = str_replace('MM','m',$dtFormat);
                                    $dtFormat = str_replace('DD','d',$dtFormat);

                                    $newDateTimeObject = DateTime::createFromFormat("Y-m-d H:i:s",$row->InputDate);

                                    if(is_object($newDateTimeObject)){
                                        $newDateTimeString = $newDateTimeObject->format($dtFormat);
                                    }
                                }catch (Exception $e) {

                                    $newDateTimeString = '';

                                }

                            }


                            $arrayInfoDataForImage[$row->f_input_id]['field-content'] = $newDateTimeString;
                        }else{
                            $arrayInfoDataForImage[$row->f_input_id]['field-content'] = $row->Short_Text;
                        }
                    }

                    $jsonFile = $wp_upload_dir['basedir'].'/contest-gallery/gallery-id-'.$galeryID.'/json/image-info/image-info-'.$nextId.'.json';
                    $fp = fopen($jsonFile, 'w');
                    fwrite($fp, json_encode($arrayInfoDataForImage));
                    fclose($fp);

                }

            }

            $processedFilesCounter++;

        }

        if($ActivateUpload==1){

            // json File kreieren wenn instant upload activation an ist!!!

            $picsSQL = $wpdb->get_results( "SELECT $table_posts.*, $tablename1.* FROM $table_posts, $tablename1 WHERE ($collect) AND $tablename1.GalleryID='$galeryID' AND $tablename1.Active='1' and $table_posts.ID = $tablename1.WpUpload ORDER BY $tablename1.id DESC");

            if(!empty($picsSQL)){

                foreach($picsSQL as $object){

                    if(empty($imageArray)){
                        $imageArray = cg_create_json_files_when_activating($galeryID,$object,$thumbSizesWp,$uploadFolder,null);
                        /*                        echo "<pre>";
                                                print_r($imageArray);
                                                echo "</pre>";*/
                    }else{
                        /*                        echo "<pre>";
                                                print_r($imageArray);
                                                echo "</pre>";*/
                        $imageArray = cg_create_json_files_when_activating($galeryID,$object,$thumbSizesWp,$uploadFolder,$imageArray);
                        /*                        echo "<pre>";
                                                print_r($imageArray);
                                                echo "</pre>";*/
                    }

                    if(!is_dir($wp_upload_dir['basedir'].'/contest-gallery/gallery-id-'.$galeryID.'/json/frontend-added-or-removed-images')){
                        mkdir($wp_upload_dir['basedir'].'/contest-gallery/gallery-id-'.$galeryID.'/json/frontend-added-or-removed-images',0755,true);
                    }

                    // simply create empty file for later check
                    $jsonFile = $wp_upload_dir['basedir'].'/contest-gallery/gallery-id-'.$galeryID.'/json/frontend-added-or-removed-images/'.$object->id.'.txt';
                    $fp = fopen($jsonFile, 'w');
                    fwrite($fp, '');
                    fclose($fp);

                }

                cg_set_data_in_images_files_with_all_data($galeryID,$imageArray,true);

                cg_create_no_script_html($imageArray,$galeryID);

                //   die;

            }

        }

    }

    // Create Json Files --- END

    if($InformAdmin==1){
        include(plugin_dir_path(__FILE__).'mail_admin.php');
    }

    if($mailConfSettings->SendConfirm==1 && !empty($userMail) && is_user_logged_in()==false){
        //   var_dump(2);

        if (filter_var($userMail, FILTER_VALIDATE_EMAIL)) {
            //     var_dump(3);

            include(plugin_dir_path(__FILE__).'mail_confirm.php');
        }

    }
    // var_dump(1);
    //   die;
    // Forward confirmation texte after upload


    $contest_gal1ery_options_input = $wpdb->prefix . "contest_gal1ery_options_input";

    $inputOptionsSQL = $wpdb->get_row( "SELECT * FROM $contest_gal1ery_options_input WHERE GalleryID='$galeryID'"); // hier aufgeh�rt. Die Gallery ID wird nicht �bertragen, muss her geholt werden aus dem Jquery Post vorher oder aus dem Wordpress-PHP
    $Forward = $inputOptionsSQL->Forward;

    $Forward_URL = '';

    if($Forward==1){

        $Forward_URL = $inputOptionsSQL->Forward_URL;
        $Forward_URL = html_entity_decode(stripslashes($Forward_URL));

        $Forward_URLcheck = substr($Forward_URL, 0, 3);
        $Forward_URLcheck = strtolower($Forward_URLcheck);

        if($Forward_URLcheck=='www'){
            if(is_ssl()){
                $Forward_URL = "https://".$Forward_URL;
            }else{
                $Forward_URL = "http://".$Forward_URL;
            }
        }

    }

    if(!empty($_POST['cg_from_gallery_form_upload'])){
        //$GalleryUploadConfirmationText = $wpdb->get_var( "SELECT GalleryUploadConfirmationText FROM $tablenameProOptions WHERE GalleryID='$galeryID'");
        // echo 1;

        $isOnlyUploadForm = false;

        if(!empty($_POST['isOnlyUploadForm'])){
            $isOnlyUploadForm = true;
        }

        if($ActivateUpload==1){

            ?>

            <script data-cg-processing="true">
                //  alert(1);
                var gid = <?php echo json_encode($galeryIDuser);?>;
                var gidReal = <?php echo json_encode($galeryID);?>;
                var data = <?php echo json_encode($imageArray);?>;
                var newImageIdsArray = <?php echo json_encode($collectImageIDs);?>;
                var processedFilesCounter = <?php echo json_encode($processedFilesCounter);?>;
                var Forward = <?php echo json_encode($Forward);?>;
                var Forward_URL = <?php echo json_encode($Forward_URL);?>;
                var isOnlyUploadForm = <?php echo json_encode($isOnlyUploadForm);?>;

                if(isOnlyUploadForm){
                    cgJsClass.gallery.upload.vars.Forward = Forward;
                    cgJsClass.gallery.upload.vars.Forward_URL = Forward_URL;
                    if(cgJsClass.gallery.upload.vars.Forward!=1){
                        cgJsClass.gallery.vars.$cgRealIds.each(function () {
                            var oneOfGalleryIdsOnPage = jQuery(this).val();
                            var gidAsStringForSure = ''+oneOfGalleryIdsOnPage;
                            if(gidAsStringForSure.indexOf(''+gidReal)==0 && gid!=oneOfGalleryIdsOnPage){
                                cgJsClass.gallery.getJson.imageDataPreProcess(oneOfGalleryIdsOnPage,data,false,processedFilesCounter,true,newImageIdsArray);
                                return false;// do imageDataPreProcess the rest will be done in the imageDataPreProcess if more gallery ids are available
                            }
                        });
                    }
                }else{
                    cgJsClass.gallery.views.close(gid,true);
                    cgJsClass.gallery.getJson.imageDataPreProcess(gid,data,false,processedFilesCounter,true,newImageIdsArray);
                }

            </script>
            <?php
        }

        exit();

    }

    if($Forward==1){

        $Forward_URL = $inputOptionsSQL->Forward_URL;
        $Forward_URL = html_entity_decode(stripslashes($Forward_URL));

        $Forward_URLcheck = substr($Forward_URL, 0, 3);
        $Forward_URLcheck = strtolower($Forward_URLcheck);

        if($Forward_URLcheck=='www'){
            if(is_ssl()){
                $Forward_URL = "https://".$Forward_URL;
            }else{
                $Forward_URL = "http://".$Forward_URL;
            }
        }

        ?>
        <script>

            // makes better redirecting visual
            var htmlElement = document.getElementsByTagName("html")[0];
            htmlElement.remove();

            // funtzt nur so als vorher bestimmte variable
            var redirectURL = <?php echo json_encode($Forward_URL);?>;

            // similar behavior as an HTTP redirect

            window.location.replace(redirectURL);


        </script>
        <?php

        exit();
        //require("forward-url.php");

        //exit;
        //echo $Forward_URL;

    }
    else{

        $permalinkURL = get_permalink();

        $checkPermalinkURL = explode('?',$permalinkURL);

        if(@$checkPermalinkURL[1]){
            $cg_upload_forward_siteURL = $checkPermalinkURL[0]."?".$checkPermalinkURL[1];

            $siteURLsort = $checkPermalinkURL[0];
        }
        else{$cg_upload_forward_siteURL = $permalinkURL."?";}

        ?>
        <script>

            // makes better redirecting visual
            var htmlElement = document.getElementsByTagName("html")[0];
            htmlElement.remove();

            // funtzt nur so als vorher bestimmte variable
            var galeryID = <?php echo json_encode($galeryID);?>;
            var cg_upload_forward_siteURL = <?php echo json_encode($cg_upload_forward_siteURL);?>;

            // funtzt nur so als vorher bestimmte variable
            var redirectURL = ""+cg_upload_forward_siteURL+"&cg_upload=success&cg_id="+galeryID+"#cg_success";
            //alert(redirectURL);
            // similar behavior as an HTTP redirect

            window.location.replace(redirectURL);


        </script>
        <?php

    }

    echo "<br/>";

}
else{

    echo "Plz don't manipulate the upload.";

    ?>


    <script data-cg-processing="true">

        var gid = <?php echo json_encode($galeryIDuser);?>;
        cgJsData[gid].vars.upload.doneUploadFailed = true;
        cgJsData[gid].vars.upload.failMessage = <?php echo json_encode("Plz don't manipulate the upload count.");?>;

    </script>

    <?php
    die;

}


?>