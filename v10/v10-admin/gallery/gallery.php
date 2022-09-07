<?php
if(!defined('ABSPATH')){exit;}

if(!isset($_POST['contest_gal1ery_post_create_data_csv'])){
    $_POST['contest_gal1ery_post_create_data_csv'] = false;
}

if(!isset($_POST['chooseAction1'])){
    $_POST['chooseAction1'] = false;
}


if(!isset($_POST['informId'])){
    $_POST['informId'] = false;
}

if(!isset($_POST['resetInformId'])){
    $_POST['resetInformId'] = false;
}

if(!isset($_POST['contest_gal1ery_create_zip'])){
    $_POST['contest_gal1ery_create_zip'] = false;
}

if(!empty($_GET['option_id'])){
    $GalleryID = sanitize_text_field($_GET['option_id']);
}else{

    if(empty($_POST['cg_id'])){
        $isNewGallery = true;
        // dann hat er reloaded und einfach die letzte gallerie anzeigen
        $GalleryID = $wpdb->get_var("SELECT MAX(id) FROM $tablenameOptions");
    }else{
        $GalleryID = sanitize_text_field($_POST['cg_id']);
    }

}

global $wp_version;

//  CHECK FIRST!!!!
$wp_upload_dir = wp_upload_dir();
// check if sort values files exists
if(!file_exists($wp_upload_dir['basedir'] . "/contest-gallery/gallery-id-".$GalleryID."/json/".$GalleryID."-images-sort-values.json")){
    cg_actualize_all_images_data_sort_values_file($GalleryID,true);
}
// check if sort values files exists --- ENDE

// check if image-info-values-file-exists
if(!file_exists($wp_upload_dir['basedir'] . "/contest-gallery/gallery-id-".$GalleryID."/json/".$GalleryID."-images-info-values.json")){
    cg_actualize_all_images_data_info_file($GalleryID);
}

// check if image-info-values-file-exists
//  CHECK FIRST  ---- END !!!!

if(!empty($_POST['cgGalleryFormSubmit']) && !empty($_POST['cgIsRealFormSubmit'])){
    include('change-gallery/0_change-gallery.php');
}

if(!isset($_POST['cg_copy'])){
    $isCopyGalleryRightNow = false;
}else{
    $isCopyGalleryRightNow = true;
}

if(empty($isNewGalleryCreated)){
    $isNewGalleryCreated = false;
}

$cg_hide_is_new_gallery = ($isNewGalleryCreated) ? 'cg_hide' : '';


if(!empty($isGalleryAjaxBackendLoad)){// when from page load then load like without without ajax call for faster processing
    $isAjaxCall = false;
}

if(empty($isAjaxCall)){
    $isAjaxCall = false;
}


include("get-data.php");
include(dirname(__FILE__) . "/../nav-gallery.php");
include("header-1.php");

if($isCopyGalleryRightNow){

    ?>

    <script>

        var gid = <?php echo json_encode($GalleryID);?>;

        var reloadUrl = window.location.href;

        if (reloadUrl.indexOf("cg_copy") >= 0){
            reloadUrl = reloadUrl.replace(/cg_copy/gi,'cg_do_nothing');
            reloadUrl = reloadUrl.replace('index.php&','index.php&option_id='+gid+'&');// <<< do not remove this!!!
        }

        history.replaceState(null,null,reloadUrl);



    </script>
    <?php
}


if($IsModernFiveStar==0 && (($AllowRating>=12 && $AllowRating<=20))){

    echo '<div style="width:935px;border: thin solid black;background-color:#ffffff;    
    padding-top: 17px;
    margin-top: 20px;margin-bottom: 20px;padding-bottom: 15px;">
    <div style="text-align: center;font-size: 14px; width: 100%; font-weight: bold;margin-bottom: 10px;">You are using old 5 stars gallery frontend look. You can correct it here:</div>
    <div style="margin: 0 auto;width:230px;"><a href="?page='.cg_get_version().'/index.php&amp;corrections_and_improvements=true&amp;option_id='.$GalleryID.'" class="cg_load_backend_link"><input type="hidden" name="option_id" value="5"><input class="cg_backend_button cg_backend_button_general" type="button" value="Corrections and Improvements" style="width:230px;"></a><br></div></div>';

}


include("header-2.php");


if($isAjaxCall){


// Set variables:
    $heightOriginalImg = 1;
    $widthOriginalImg = 1;


// Bestimmen ob ABSTEIGEND oder AUFSTEIGEND

// -------------------------------Ausgabe der eingetragenen Felder. Hauptdiv id=sortable. Sortierbare Felder div id=cgSortableDiv

    echo '<input type="hidden" name="option_id" value="'. $GalleryID .'">';
    //echo "<div id='sortable' style='width:935px;border: thin solid black;background-color:#fff;padding-bottom:50px;padding-left:20px;padding-right:20px;padding-top:20px;'>";
    echo "<input type='hidden' name='changeGalery' value='changeGalery'>";


    echo "<ul id='cgSortable' >";

    if(!empty($categories)){
        $cgUncheckedCategoriesMessageAboveGalleryHide = 'cg_hide';
        if($countCategories>=1 && $totalCountActiveImages==0 && $counterCheckedCategories != $countCategories+1 && count($selectSQL)){// +1 because of other
            $cgUncheckedCategoriesMessageAboveGalleryHide = '';
        }
        echo '<div id="cgUncheckedCategoriesMessageAboveGallery" style="" class="'.$cgUncheckedCategoriesMessageAboveGalleryHide.'"><strong>NOTE</strong><br>There are unchecked categories above. Unless there are no activated files for checked categories no files will be visible in frontend.</div>';
    }

    if(!empty($_POST['cgGalleryFormSubmit'])){
        echo "<p id='cg_changes_saved' style='font-size:18px;'><strong>Changes saved</strong></p>";
    }

    echo "<div id='cgNoImagesFound' class='cg_hide'>No files found</div>";

    // Bei der ersten Abarbeitung notwendig
    //	echo "<li style='width:891px;border: thin solid black;padding-top:10px;padding-bottom:10px;display:table;' id='div' class='cgSortableDiv'>";
// Wird gebraucht um die höchste RowID am Anfang zu ermitln
    $r = 0;

    $uploadFolder = wp_upload_dir();

    foreach($selectSQL as $value){

        /*$selectedCheck = "".$value->Active."";

            if ($selectedCheck == 1){
            $checkedActive = "checked";
            }
            else {
            $checkedActive = "";
            }*/

        $id = $value->id;
        $rowid = $value->rowid;
        $ImgType = $value->ImgType;
        $Timestamp = $value->Timestamp;
        $NamePic = $value->NamePic;
        $CountC = $value->CountC;
        $rating = $value->Rating;
        $countR = $value->CountR;
        $countS = $value->CountS;
        $WpUpload = $value->WpUpload;
        $WpUserId = $value->WpUserId;
        $Winner = $value->Winner;
        $widthOriginalImg = $value->Width;
        $heightOriginalImg = $value->Height;
        $Active = $value->Active;
        $rThumb = $value->rThumb;
        $rSource = $value->rSource;
        $addCountS = $value->addCountS;
        $addCountR1 = $value->addCountR1;
        $addCountR2 = $value->addCountR2;
        $addCountR3 = $value->addCountR3;
        $addCountR4 = $value->addCountR4;
        $addCountR5 = $value->addCountR5;
        $addCountR6 = $value->addCountR6;
        $addCountR7 = $value->addCountR7;
        $addCountR8 = $value->addCountR8;
        $addCountR9 = $value->addCountR9;
        $addCountR10 = $value->addCountR10;
        $imageCategory = $value->Category;
        $exifData = $value->Exif;
        $IP = $value->IP;
        $CookieId = $value->CookieId;
        $Informed = $value->Informed;

        $emailStatus = false;

        if(!empty($WpUserId) AND !empty($allWpUsersByIdArray[$WpUserId])){
            $getEntriesMail = $allWpUsersByIdArray[$WpUserId]['user_email'];
        }

            //$getEntries = $wpUser->user_email;

        /*		if ($Active == 1){
                    $checkedActive = "checked";
                }
                else {
                    $checkedActive = "";
                }*/

        //echo $WpUserId;

        //$urlForFacebook=$urlSource.'/wp-content/uploads/contest-gallery/gallery-id-'.$GalleryID.'/'.$Timestamp.$NamePic.".html";
//echo $urlForFacebook;
        //echo "$id";

        if(!$rating){$rating=0;}

        // Die höchste RowID wird gebraucht und später von JavaScript verarbeitet
        /*$r++;

        if ($r==1) {

        echo '<input type="hidden" id="highestRowId" value="'. $rowid .'">';

        }*/
        // Die höchste RowID wird gebraucht und später von JavaScript verarbeitet --- END


        //	echo "<br/>";

        if($Active == 1){
            $cg_sortable_div_status = 'cg_sortable_div_active';
        }
        else{
            $cg_sortable_div_status = 'cg_sortable_div_inactive';
        }
        echo "<li id='div$id' class='cgSortableDiv cg_sortable_div $cg_sortable_div_status'>";
        echo "<div class='cg_drag_area' ><img class='cg_drag_area_icon' src='$cgDragIcon'></div>";


        // hidden inputs zur bestimmung der Reihenfolge
        echo "<input type='hidden' name='cg_row[$id]'  class='rowId cg_input_vars_count' disabled value='$rowid'>"; // Zur Feststellung der Reihenfolge, wird vom Javascript verarbeitet
        // hidden inputs zur bestimmung der Reihenfolge ENDE



        // ------ Bild wird mittig und passend zum Div angezeigt


        // destination of the uploaded original image



        // Feststellen der Quelle des Original Images
        //	echo "WpUpload: $WpUpload";


        if($WpUpload==0){
            $sourceOriginalImg = $uploadFolder['basedir'].'/contest-gallery/gallery-id-'.$GalleryID.'/'.$value->Timestamp.'_'.$value->NamePic.'.'.$value->ImgType; // Pfad zum Bilderordner angeben
            $sourceOriginalImgShow = $uploadFolder['baseurl'].'/contest-gallery/gallery-id-'.$GalleryID.'/'.$value->Timestamp.'_'.$value->NamePic.'.'.$value->ImgType; // Pfad zum Bilderordner angeben
            list($widthOriginalImg, $heightOriginalImg) = getimagesize($sourceOriginalImg); // Breite und Höhe von original Image

        }
        else{

            //	$wp_image_info = $wpdb->get_row("SELECT * FROM $table_posts WHERE ID = '$WpUpload'");
            $image_url = $allWpPostsByWpUploadIdArray[$WpUpload]['guid'];
            $post_title = $allWpPostsByWpUploadIdArray[$WpUpload]['post_title'];
            $post_name = $allWpPostsByWpUploadIdArray[$WpUpload]['post_name'];
            $post_description = $allWpPostsByWpUploadIdArray[$WpUpload]['post_content'];
            $post_excerpt = $allWpPostsByWpUploadIdArray[$WpUpload]['post_excerpt'];
            $post_type = $allWpPostsByWpUploadIdArray[$WpUpload]['post_mime_type'];
            $wp_image_id = $allWpPostsByWpUploadIdArray[$WpUpload]['ID'];


            /*						$post_title = $wp_image_info->post_title;
                                    $post_name = $wp_image_info->post_name;
                                    $post_description = $wp_image_info->post_content;
                                    $post_excerpt = $wp_image_info->post_excerpt;
                                    $post_type = $wp_image_info->post_mime_type;
                                    $wp_image_id = $wp_image_info->ID;*/

            $sourceOriginalImgShow = $image_url;


            $check = explode($uploadFolder['baseurl'],$image_url);
            $sourceOriginalImg = $image_url;


        }

        if($rThumb=='90' or $rThumb=='270'){
            $rotateRatio = $widthOriginalImg/$heightOriginalImg;
            $widthOriginalImgContainer = $widthOriginalImg;
            $widthOriginalImg = $heightOriginalImg;
            $heightOriginalImg = $widthOriginalImgContainer;
        }

        $WidthThumb = 160;
        $HeightThumb = 106;
        $WidthThumbImageShouldBe = 160+100;// eventually user settings very low, this why this check and + 100 because to go sure quality is always good
        if(cg_is_is_image($ImgType)){

        // Ermittlung der Höhe nach Skalierung. Falls unter der eingestellten Höhe, dann nächstgrößeres Bild nehmen.
        $heightScaledThumb = $WidthThumb*$heightOriginalImg/$widthOriginalImg;

        // Falls unter der eingestellten Höhe, dann größeres Bild nehmen (normales Bild oder panorama Bild, kein Vertikalbild)

        if ($heightScaledThumb <= $HeightThumb) {

            //$widthScaledThumb = $HeightThumb*$widthOriginalImg/$heightOriginalImg;
            if($cgVersion>=7){
                // eventually user settings very low, this why this check
                if($WidthThumbImageShouldBe <= $thumbSizesWp['medium_size_w']){
                    $imageThumb = wp_get_attachment_image_src($WpUpload, 'large');
                }else{
                    $imageThumb = wp_get_attachment_image_src($WpUpload, 'large');
                }
                $imageThumb = $imageThumb[0];
            }
            else{// in case before version 7
                $imageThumb = '';
            }

            // Bestimmung von Breite des Bildes
            $WidthThumbPic = $HeightThumb*$widthOriginalImg/$heightOriginalImg;
            $WidthThumbPicForCalculation = $WidthThumbPic;
            $WidthThumbPic = $WidthThumbPic.'px';

            // Bestimmung wie viel links und rechts abgeschnitten werden soll
            $paddingLeftRight = ($WidthThumbPicForCalculation-$WidthThumb)/2;
            $paddingLeftRight = $paddingLeftRight.'px';

            $padding = "left: -$paddingLeftRight;right: -$paddingLeftRight";

        }

        // Falls über der eingestellten Höhe, dann kleineres Bild nehmen (kein Vertikalbild)
        if ($heightScaledThumb > $HeightThumb) {

            if($cgVersion>=7){
                // eventually user settings very low, this why this check
                if($WidthThumbImageShouldBe <= $thumbSizesWp['medium_size_w']){
                    $imageThumb = wp_get_attachment_image_src($WpUpload, 'large');
                }else{
                    $imageThumb = wp_get_attachment_image_src($WpUpload, 'large');
                }
                $imageThumb = $imageThumb[0];
            }
            else{// in case before version 7
                $imageThumb = '';
            }


            if($rThumb=='90' or $rThumb=='270'){

                $WidthThumbPic = $WidthThumb*$rotateRatio;
                $WidthThumbPic = $WidthThumbPic.'px';

            }
            else{
                // Bestimmung von Breite des Bildes
                $WidthThumbPic = $WidthThumb.'px';
            }


            // Bestimmung wie viel oben und unten abgeschnitten werden soll
            $heightImageThumb = $WidthThumb*$heightOriginalImg/$widthOriginalImg;
            $paddingTopBottom = ($heightImageThumb-$HeightThumb)/2;
            $paddingTopBottom = $paddingTopBottom.'px';

            $padding = "top: -$paddingTopBottom;bottom: -$paddingTopBottom";

        }

        // Bild wird mittig und passend zum Div angezeigt	--------  ENDE

        }

        // ----------- Ermitteln der Sprache des Blogs, um das Upload Datum in richtiger schreibweise anzuzeigen

        //$uploadTime = date('d-M-Y H:i', $value->Timestamp);
        $uploadTime = cg_get_time_based_on_wp_timezone_conf($value->Timestamp,'d-M-Y H:i:s');

        // Ermitteln der Sprache des Blogs, um das Upload Datum in richtiger schreibweise anzuzeigen  ------------  ENDE

        //$uploads = wp_upload_dir();
//$WPdestination = $uploads['baseurl'].'/contest-gallery/gallery-id-'.$GalleryID.'/'; // Pfad zum Bilderordner angeben


        echo "<div class='cg_backend_info_container'>";

        $WinnerStatus = (!empty($Winner)) ? 'cg_status_winner_true' : 'cg_status_winner_false';
        $WinnerStatusCheckbox = (!empty($Winner)) ? '' : 'disabled';

        echo "<div class='$WinnerStatus cg_status_winner_visual'><div>WINNER</div></div>";

        if($WpUpload>=1){
            $checkCookieIdOrIPMarginLeft = '';
            if($pro_options->RegUserUploadOnly=='2'){
                $checkCookieIdOrIP = ", Cookie ID";
                $checkCookieIdOrIPMarginLeft = 'margin-top: -81px !important;';
            }else if($pro_options->RegUserUploadOnly=='3'){
                $checkCookieIdOrIP = ", IP";
            }

            echo '<span class="cg-info-container cg-info-container-gallery-user" style="display: none;margin-left:-31px !important;'.$checkCookieIdOrIPMarginLeft.'">File name, exif data, file id or user email, user nickname'.$checkCookieIdOrIP.' must contain the searched value</span>';
            echo "<input type='hidden' class='cg_wp_post_title' value='$post_title'>";
            echo "<input type='hidden' class='cg_wp_post_name' value='$post_name'>";
            echo "<input type='hidden' class='cg_wp_post_content' value='$post_description'>";
            if($WpUserId>=1 AND !empty($allWpUsersByIdArray[$WpUserId])){
                echo "<input type='hidden' class='cg_wp_user_login' value='".$allWpUsersByIdArray[$WpUserId]['user_login']."'>";
                echo "<input type='hidden' class='cg_wp_user_nicename' value='".$allWpUsersByIdArray[$WpUserId]['user_nicename']."'>";
                echo "<input type='hidden' class='cg_wp_user_email' value='".$allWpUsersByIdArray[$WpUserId]['user_email']."'>";
                echo "<input type='hidden' class='cg_wp_user_display_name' value='".$allWpUsersByIdArray[$WpUserId]['display_name']."'>";
            }
            echo "<input type='hidden' class='cg_image_id' value='$id'>";
        }

        if($ImgType=='jpg' OR $ImgType=='jpeg' OR $ImgType=='png' OR $ImgType=='gif' OR $ImgType=='ico'){
            echo "<div class='cg_backend_rotate_image'>";
            echo "<a class='cg_image_action_href cg_load_backend_link' href=\"?page=".cg_get_version()."/index.php&option_id=$GalleryID&cg_image_rotate=true&cg_image_id=$id&cg_image_wp_id=$WpUpload\"><span class='cg_image_action_span'>Rotate Image</span></a>";
            echo "</div>";
        }else{
            echo "<div style='padding:0;margin-top: 10px;'></div>";
        }

        echo '<div class="cg_backend_picture_id_container" >
id: '.$id.'
</div>';

        if($ImgType=='mp4' || $ImgType=='mov' || $ImgType=='avi' || $ImgType=='wmv' || $ImgType=='webm'){
            echo '<div class="cg_backend_image_full_size_target_video cg_backend_image_full_size_target_'.$ImgType.'"  ></div>';
        }

        echo '<div class="cg_backend_image_full_size_target" data-file-type="'.$ImgType.'"  data-name-pic="'.$NamePic.'" data-original-src="'.$sourceOriginalImgShow.'" 
         style="width:160px;height:106px;overflow: hidden !important;position: relative;float:left;display:inline;">';
            if(cg_is_alternative_file_type_file($ImgType)){
                echo '<a href="'.$sourceOriginalImgShow.'" target="_blank" title="Show file" alt="Show file">';
                    echo '<div class="cg_backend_image_full_size_target_'.$ImgType.'"></div>';
                echo '</a>';
            }else if(cg_is_alternative_file_type_video($ImgType)){
                echo '<a href="'.$sourceOriginalImgShow.'" target="_blank" title="Show file" alt="Show file">';
                    echo '<video width="160" height="106"  >';
                        echo '<source src="'.$sourceOriginalImgShow.'" type="video/mp4">';
                        echo '<source src="'.$sourceOriginalImgShow.'" type="video/'.$ImgType.'">';
                    echo '</video>';
                echo '</a>';
            }else{
        echo '<a href="'.$sourceOriginalImgShow.'" target="_blank" title="Show full size" alt="Show full size"><img class="cg'.$rThumb.'degree" src="'.$imageThumb.'" style="'.$padding.';position: absolute !important;max-width:none !important;" width="'.$WidthThumbPic.'"></a>';
        //echo '<a href="'.$sourceOriginalImgShow.'" target="_blank" title="Show full size" alt="Show full size"><img src="'.$WPdestination.$value->Timestamp.'_'.$value->NamePic.'-300width.'.$value->ImgType.'" style="'.$padding.';position: absolute !important;max-width:none !important;" width="'.$WidthThumbPic.'"></a>';
            }
        echo "</div>";
        echo '<div class="cg_backend_info_upload_date_container">
<span class="cg_backend_info_details_small">Added on<br>'.$uploadTime.'</span>';

        if($RegUserUploadOnly==3){
            echo '<span class="cg_backend_info_details_small">IP '.$IP.'</span>';
            echo "<input type='hidden' class='cg_cookie_id_or_ip' value='".$IP."'>";
        }
        if($RegUserUploadOnly==2){
            if(!empty($CookieId)){
                echo '<span class="cg_backend_info_details_small">Cookie ID '.$CookieId.'</span>';
                echo "<input type='hidden' class='cg_cookie_id_or_ip' value='".$CookieId."'>";
            }
        }
        echo '</div>';

// eventually for future versions
        if(false){
            if(function_exists('exif_read_data')){


                echo '<div class="cg-exif-container" >';
                echo '<button type="button">Exif</button>';

                echo '<div class="cg-exif-append">';

                if(empty($exifData)){
                    echo "<p> Exif data is available since plugin version 10.7.0.
                          If you want to see exif data of this image then simply resave it at the bottom of this area. </p>";
                }else{
                    foreach($exifData as $exifKey => $exifValue){

                    }
                }

                echo '</div>';


                echo '</div>';

            }
        }

        // Berechnung und Anzeige des durchschnittlichen Ratings

        if(($AllowRating>=12 && $AllowRating<=20)){

            echo '<div class="cg_5_star_main_rating_container">';

            if($IsModernFiveStar==1){

                $AllowRatingMax = $AllowRating-10;

                $RatingOverview = $wpdb->get_results( $wpdb->prepare(
                    "
                                        SELECT Rating, COUNT(*) AS NumberOfRows
                                        FROM $tablenameIP
                                        WHERE GalleryID = %d AND Rating >= %d AND Rating <= %d AND pid = %d 
                                        GROUP By Rating
                                    ",
                    $GalleryID,1,$AllowRatingMax, $id
                ) );

                $countR = count($RatingOverview) ;

                $RatingOverviewArray = [];

                if(count($RatingOverview)){
                    foreach ($RatingOverview as $item) {
                        $RatingOverviewArray[$item->Rating] = $item->NumberOfRows;
                    }
                }

                for($iR=1;$iR<=$AllowRating-10;$iR++){
                    if(!empty($RatingOverviewArray[$iR])){
                        ${'countR'.$iR} = $RatingOverviewArray[$iR];
                    }else{
                        ${'countR'.$iR} = 0;
                    }
                }

            }else{

                $AllowRatingMax = $AllowRating-10;

                $RatingOverview = $wpdb->get_results( $wpdb->prepare(
                    "
                                        SELECT Rating, COUNT(*) AS NumberOfRows
                                        FROM $tablenameIP
                                        WHERE GalleryID = %d AND Rating >= %d AND Rating <= %d AND pid = %d 
                                        GROUP By Rating
                                    ",
                    $GalleryID,1,$AllowRatingMax, $imageId
                ) );

                $countR = count($RatingOverview) ;

                $RatingOverviewArray = [];

                if(count($RatingOverview)){
                    foreach ($RatingOverview as $item) {
                        $RatingOverviewArray[$item->Rating] = $item->NumberOfRows;
                    }
                }

                for($iR=1;$iR<=$AllowRating-10;$iR++){
                    if(!empty($RatingOverviewArray[$iR])){
                        ${'countR'.$iR} = $RatingOverviewArray[$iR];
                    }else{
                        ${'countR'.$iR} = 0;
                    }
/*                    ${'countR'.$iR} = $wpdb->get_var( $wpdb->prepare(
                        "
								SELECT COUNT(*) AS NumberOfRows
								FROM $tablenameIP
								WHERE GalleryID = %d and Rating = %d and pid = %d
							",
                        $GalleryID,$iR,$id
                    ) );*/
                }

                /*$countR1 = $wpdb->get_var( $wpdb->prepare(
                    "
								SELECT COUNT(*) AS NumberOfRows
								FROM $tablenameIP
								WHERE GalleryID = %d and Rating = %d and pid = %d
							",
                    $GalleryID,1,$id
                ) );

                $countR2 = $wpdb->get_var( $wpdb->prepare(
                    "
								SELECT COUNT(*) AS NumberOfRows
								FROM $tablenameIP
								WHERE GalleryID = %d and Rating = %d and pid = %d
							",
                    $GalleryID,2,$id
                ) );

                $countR3 = $wpdb->get_var( $wpdb->prepare(
                    "
								SELECT COUNT(*) AS NumberOfRows
								FROM $tablenameIP
								WHERE GalleryID = %d and Rating = %d and pid = %d
							",
                    $GalleryID,3,$id
                ) );

                $countR4 = $wpdb->get_var( $wpdb->prepare(
                    "
								SELECT COUNT(*) AS NumberOfRows
								FROM $tablenameIP
								WHERE GalleryID = %d and Rating = %d and pid = %d
							",
                    $GalleryID,4,$id
                ) );

                $countR5 = $wpdb->get_var( $wpdb->prepare(
                    "
								SELECT COUNT(*) AS NumberOfRows
								FROM $tablenameIP
								WHERE GalleryID = %d and Rating = %d and pid = %d
							",
                    $GalleryID,5,$id
                ) );*/

            }

            for($iR=1;$iR<=$AllowRating-10;$iR++){
                if(empty(${'countR'.$iR} )){
                    ${'countR'.$iR}  = 0;
                }
            }

            /*if(empty($countR1)){
                $countR1 = 0;
            }
            if(empty($countR2)){
                $countR2 = 0;
            }
            if(empty($countR3)){
                $countR3 = 0;
            }
            if(empty($countR4)){
                $countR4 = 0;
            }
            if(empty($countR5)){
                $countR5 = 0;
            }*/


            for($iR=1;$iR<=$AllowRating-10;$iR++){
                ${'countR'.$iR.'origin'}  = ${'countR'.$iR};
            }

/*            $countR1origin = $countR1;
            $countR2origin = $countR2;
            $countR3origin = $countR3;
            $countR4origin = $countR4;
            $countR5origin = $countR5;*/

            $ratingCummulated = 0;

            if($Manipulate==1){

                for($iR=1;$iR<=$AllowRating-10;$iR++){
                    ${'ratingCummulated'.$iR} = ${'countR'.$iR}*$iR+(${'addCountR'.$iR}*$iR);
                    $ratingCummulated = $ratingCummulated + ${'ratingCummulated'.$iR};
                    ${'countR'.$iR}  = ${'countR'.$iR}+${'addCountR'.$iR};
                }
/*                $countR1 = $countR1+$addCountR1;
                $countR2 = $countR2+$addCountR2;
                $countR3 = $countR3+$addCountR3;
                $countR4 = $countR4+$addCountR4;
                $countR5 = $countR5+$addCountR5;*/
            }else{
                for($iR=1;$iR<=$AllowRating-10;$iR++){
                    ${'ratingCummulated'.$iR} = ${'countR'.$iR}*$iR;
                    $ratingCummulated = $ratingCummulated + ${'ratingCummulated'.$iR};
                }
            }

            if($Manipulate==1){
                $countRtotalCheck = $countR;
                for($iR=1;$iR<=$AllowRating-10;$iR++){
                    $countRtotalCheck = $countRtotalCheck+${'addCountR'.$iR};
                }
                //$countRtotalCheck = $countR+$addCountR1+$addCountR2+$addCountR3+$addCountR4+$addCountR5;
            }
            else{
                $countRtotalCheck = $countR;
            }

            $countManipulateCummulated = 0;
            $countManipulateMultiplicated = 0;
            $countManipulateCummulatedHide = '';

            if($Manipulate==1){
                $countManipulateCummulated = 0;
                $countManipulateMultiplicated = 0;
                for($iR=1;$iR<=$AllowRating-10;$iR++){
                    $countManipulateCummulated = $countManipulateCummulated+${'addCountR'.$iR};
                    $countManipulateMultiplicated = $countManipulateMultiplicated+(${'addCountR'.$iR}*$iR);
                }
            }

            if ($countRtotalCheck!=0){
                $averageStars = $ratingCummulated/$countRtotalCheck;
                $averageStarsRounded = round($averageStars,1);
                //echo "<br>averageStars: $averageStars<br>";
            }else{$countRtotalCheck=0; $averageStarsRounded = 0;}

           // var_dump(intval($countR));
          //  var_dump(intval($rating));
           // var_dump(intval($value->CountRtotalSumAdd));

            for($iR=1;$iR<=$AllowRating-10;$iR++){
                ${'starTest'.$iR} = 'cg_gallery_rating_div_one_star_off';
            }

/*            $starTest1 = 'cg_gallery_rating_div_one_star_off';
            $starTest2 = 'cg_gallery_rating_div_one_star_off';
            $starTest3 = 'cg_gallery_rating_div_one_star_off';
            $starTest4 = 'cg_gallery_rating_div_one_star_off';
            $starTest5 = 'cg_gallery_rating_div_one_star_off';*/

            for($iR=1;$iR<=$AllowRating-10;$iR++){
                ${'star'.$iR.'Class'} = 'cg_backend_star_off';
            }

/*            $star1Class = 'cg_backend_star_off';
            $star2Class = 'cg_backend_star_off';
            $star3Class = 'cg_backend_star_off';
            $star4Class = 'cg_backend_star_off';
            $star5Class = 'cg_backend_star_off';*/

            for($iR=1;$iR<=$AllowRating-10;$iR++){
                if($iR==$AllowRating-10){// then must be last one!
                    $iRminus1 = $iR-1;
                    $iFloat75minus1 = floatval($iR.'.75')-1;
                    if($averageStarsRounded>=$iFloat75minus1){${'starTest'.$iR}  = 'cg_gallery_rating_div_one_star_on';${'star'.$iR.'Class'} = 'cg_backend_star_on';}
                }else{
                    if($iR==1){
                        if($averageStarsRounded>=1){$starTest1 = 'cg_gallery_rating_div_one_star_on';$star1Class = 'cg_backend_star_on';}
                        if($averageStarsRounded>=1.25 AND $averageStarsRounded<1.75){$starTest2 = 'cg_gallery_rating_div_one_star_half_off';${'star'.$iR.'Class'} = 'cg_backend_star_half_off';}
                    }else{
                        $iRminus1 = $iR-1;
                        $iFloat75minus1 = floatval($iR.'.75')-1;
                        $iFloat25 = floatval($iR.'.25');
                        $iFloat75 = floatval($iR.'.75');
                        if($averageStarsRounded>=$iFloat75minus1){${'starTest'.$iRminus1} = 'cg_gallery_rating_div_one_star_on';${'star'.$iRminus1.'Class'} = 'cg_backend_star_on';}
                        if($averageStarsRounded>=$iFloat25 AND $averageStarsRounded<$iFloat75){${'starTest'.$iR} = 'cg_gallery_rating_div_one_star_half_off';${'star'.$iR.'Class'} = 'cg_backend_star_half_off';}
                    }
                }
            }

            /*if($averageStarsRounded>=1){$starTest1 = 'cg_gallery_rating_div_one_star_on';$star1Class = 'cg_backend_star_on';}
            if($averageStarsRounded>=1.25 AND $averageStarsRounded<1.75){$starTest2 = 'cg_gallery_rating_div_one_star_half_off';$star2Class = 'cg_backend_star_half_off';}

            if($averageStarsRounded>=1.75){$starTest2 = 'cg_gallery_rating_div_one_star_on';$star2Class = 'cg_backend_star_on';}
            if($averageStarsRounded>=2.25 AND $averageStarsRounded<2.75){$starTest3 = 'cg_gallery_rating_div_one_star_half_off';$star3Class = 'cg_backend_star_half_off';}

            if($averageStarsRounded>=2.75){$starTest3 = 'cg_gallery_rating_div_one_star_on';$star3Class = 'cg_backend_star_on';}
            if($averageStarsRounded>=3.25 AND $averageStarsRounded<3.75){$starTest4 = 'cg_gallery_rating_div_one_star_half_off';$star4Class = 'cg_backend_star_half_off';}

            if($averageStarsRounded>=3.75){$starTest4 = 'cg_gallery_rating_div_one_star_on';$star4Class = 'cg_backend_star_on';}
            if($averageStarsRounded>=4.25 AND $averageStarsRounded<4.75){$starTest5 = 'cg_gallery_rating_div_one_star_half_off';$star5Class = 'cg_backend_star_half_off';}

            if($averageStarsRounded>=4.75){$starTest5 = 'cg_gallery_rating_div_one_star_on';$star5Class = 'cg_backend_star_on';}*/

            echo '<div class="cg_rating_5_star_img_div_container">';

            if($ratingCummulated>0){
                echo "<div class='cg_backend_star cg_backend_five_star cg_backend_five_stars_one_star cg_backend_star_on' ></div>";
            }else{
                echo "<div class='cg_backend_star cg_backend_five_star cg_backend_five_stars_one_star cg_backend_star_off' ></div>";
            }

/*            for($iR=1;$iR<=$AllowRating-10;$iR++){
                echo "<div class='cg_backend_star cg_backend_five_star cg_backend_five_stars_one_star ".${'star'.$iR.'Class'}."' ></div>";
            }*/

/*            echo "<div class='cg_backend_star cg_backend_five_star cg_backend_five_stars_one_star $star1Class' ></div>";
            echo "<div class='cg_backend_star cg_backend_five_star cg_backend_five_stars_two_star $star2Class' ></div>";
            echo "<div class='cg_backend_star cg_backend_five_star cg_backend_five_stars_three_star $star3Class' ></div>";
            echo "<div class='cg_backend_star cg_backend_five_star cg_backend_five_stars_four_star $star4Class' ></div>";
            echo "<div class='cg_backend_star cg_backend_five_star cg_backend_five_stars_five_star $star5Class' ></div>";*/
/*            echo "<div class='cg_rating_value_countR_div cg_rating_value_countR'><span class='cg_rating_value_countR_content'>".$countRtotalCheck."</span>
 (<span title='average' class='cg_rating_value_countR_average_title'>∅</span> <span  title='average' class='cg_rating_value_countR_average'>$averageStarsRounded</span>)</div>";*/

            echo "<div class='cg_rating_value_countR_div_cummulated' style='font-weight: bold;' title='sum'>$ratingCummulated</div>";

            if($Manipulate==1){

                $countManipulateMultiplicatedHide = '';

                if($countManipulateCummulated<1){
                    $countManipulateMultiplicatedHide = 'cg_hide';
                }

                echo "<div class='cg_rating_value_countR_additional_votes cg_rating_value_countR_additional_votes_total $countManipulateMultiplicatedHide'>".$countManipulateMultiplicated."</div>";
            }

            echo '</div>';

            //echo "<div style='display:inline-block;position:relative;font-size:12px;v-align: top;line-height: 12px;height: 12px;color:#fff;text-align:center;margin-top:4px;' ><b>Cumulated: (<span class='cg_rating_value_countR_cumulated'>".$ratingCummulated."</span>)</b></div>";
            //	echo "<br/>";

            for($iR=$AllowRating-10;$iR>=1;$iR--){
               // echo "<div class='cg_backend_star cg_backend_five_star cg_backend_five_stars_one_star ".${'star'.$iR.'Class'}."' ></div>";

                // CONTINUE HERE!!!!
                echo '<div class="cg_stars_overview">';

                    echo "<div class='cg_backend_star_number'>".$iR."</div>";
                    echo "<div class='cg_backend_star cg_backend_five_star cg_backend_star_on'></div>";
                    echo "<div class='cg_stars_overview_countR cg_rating_value_countR".$iR."' >".${'countR'.$iR}."</div>";
                    echo "<div class='cg_stars_overview_equal' > = </div>";
                    echo "<div class='cg_stars_overview_rating_cummulated' > ".${'ratingCummulated'.$iR}." </div>";

                    if($Manipulate==1){
                        $cg_hide = (${'addCountR'.$iR}>=1) ? '' : 'cg_hide';
                        ${'addCountR'.$iR.'multiplicated'} = ${'addCountR'.$iR} * $iR;
                        echo "<div class='cg_rating_value_countR_additional_votes cg_rating_value_countR_additional_votes_".$iR." $cg_hide'>".${'addCountR'.$iR.'multiplicated'}."</div>";
                    }

                echo "</div>";
            }

            /*echo '<div class="cg_stars_overview">';

            echo "<div class='cg_backend_star cg_backend_five_star cg_backend_star_on'></div>";
            echo "<div class='cg_backend_star cg_backend_five_star cg_backend_star_off'></div>";
            echo "<div class='cg_backend_star cg_backend_five_star cg_backend_star_off'></div>";
            echo "<div class='cg_backend_star cg_backend_five_star cg_backend_star_off'></div>";
            echo "<div class='cg_backend_star cg_backend_five_star cg_backend_star_off'></div>";
            echo "<div class='cg_stars_overview_countR cg_rating_value_countR1' >".$countR1."</div>";

            if($Manipulate==1){
                $cg_hide = ($addCountR1>=1) ? '' : 'cg_hide';
                echo "<div class='cg_rating_value_countR_additional_votes cg_rating_value_countR_additional_votes_1 $cg_hide'>".$addCountR1."</div>";
            }

            echo "</div>";

            echo '<div class="cg_stars_overview">';

            echo "<div class='cg_backend_star cg_backend_five_star cg_backend_star_on'></div>";
            echo "<div class='cg_backend_star cg_backend_five_star cg_backend_star_on'></div>";
            echo "<div class='cg_backend_star cg_backend_five_star cg_backend_star_off'></div>";
            echo "<div class='cg_backend_star cg_backend_five_star cg_backend_star_off'></div>";
            echo "<div class='cg_backend_star cg_backend_five_star cg_backend_star_off'></div>";
            echo "<div class='cg_stars_overview_countR cg_rating_value_countR2' >".$countR2."</div>";

            if($Manipulate==1){
                $cg_hide = ($addCountR2>=1) ? '' : 'cg_hide';
                echo "<div class='cg_rating_value_countR_additional_votes cg_rating_value_countR_additional_votes_2 $cg_hide'>".$addCountR2."</div>";
            }

            echo "</div>";


            echo '<div class="cg_stars_overview">';

            echo "<div class='cg_backend_star cg_backend_five_star cg_backend_star_on'></div>";
            echo "<div class='cg_backend_star cg_backend_five_star cg_backend_star_on'></div>";
            echo "<div class='cg_backend_star cg_backend_five_star cg_backend_star_on'></div>";
            echo "<div class='cg_backend_star cg_backend_five_star cg_backend_star_off'></div>";
            echo "<div class='cg_backend_star cg_backend_five_star cg_backend_star_off'></div>";
            echo "<div class='cg_stars_overview_countR cg_rating_value_countR3' >".$countR3."</div>";

            if($Manipulate==1){
                $cg_hide = ($addCountR3>=1) ? '' : 'cg_hide';
                echo "<div class='cg_rating_value_countR_additional_votes cg_rating_value_countR_additional_votes_3 $cg_hide'>".$addCountR3."</div>";
            }

            echo "</div>";

            echo '<div class="cg_stars_overview">';

            echo "<div class='cg_backend_star cg_backend_five_star cg_backend_star_on'></div>";
            echo "<div class='cg_backend_star cg_backend_five_star cg_backend_star_on'></div>";
            echo "<div class='cg_backend_star cg_backend_five_star cg_backend_star_on'></div>";
            echo "<div class='cg_backend_star cg_backend_five_star cg_backend_star_on'></div>";
            echo "<div class='cg_backend_star cg_backend_five_star cg_backend_star_off'></div>";
            echo "<div class='cg_stars_overview_countR cg_rating_value_countR4' >".$countR4."</div>";

            if($Manipulate==1){
                $cg_hide = ($addCountR4>=1) ? '' : 'cg_hide';
                echo "<div class='cg_rating_value_countR_additional_votes cg_rating_value_countR_additional_votes_4 $cg_hide'>".$addCountR4."</div>";
            }

            echo "</div>";

            echo '<div class="cg_stars_overview">';

            echo "<div class='cg_backend_star cg_backend_five_star cg_backend_star_on'></div>";
            echo "<div class='cg_backend_star cg_backend_five_star cg_backend_star_on'></div>";
            echo "<div class='cg_backend_star cg_backend_five_star cg_backend_star_on'></div>";
            echo "<div class='cg_backend_star cg_backend_five_star cg_backend_star_on'></div>";
            echo "<div class='cg_backend_star cg_backend_five_star cg_backend_star_on'></div>";
            echo "<div class='cg_stars_overview_countR cg_rating_value_countR5' >".$countR5."</div>";

            if($Manipulate==1){
                $cg_hide = ($addCountR5>=1) ? '' : 'cg_hide';
                echo "<div class='cg_rating_value_countR_additional_votes cg_rating_value_countR_additional_votes_5 $cg_hide'>".$addCountR5."</div>";
            }

            echo "</div>";*/

            echo "<div class='cg-show-votes cg-show-votes-five-stars-area'><a class='cg_image_action_href cg_load_backend_link' href='?page=".cg_get_version()."/index.php&image_id=$id&show_votes=true&option_id=$GalleryID'><span class='cg_image_action_span'>Show votes</span></a></div>";

            echo '</div>';


        }
        else if($AllowRating==2){

            $countS = $wpdb->get_var( $wpdb->prepare(
                "
                                        SELECT COUNT(*) AS NumberOfRows
                                        FROM $tablenameIP
                                        WHERE GalleryID = %d AND RatingS = %d AND pid = %d
                                    ",
                $GalleryID,1,$id
            ) );

            echo '<div class="cg_allow_rating_one_star">';

            echo "<div class='cg_rating_center' >";

            if($Manipulate==1){
                $finalCountSvalue = $countS+$addCountS;
            }else{
                $finalCountSvalue = $countS;
            }

            if ($countS>0){
                $countS = $countS;
            }
            else{$countS=0;}

            if($finalCountSvalue>=1){
                $starTest6 = $iconsURL.'/star_48_reduced.png';
                $oneStarClass = 'cg_backend_star_on';
            }
            else{
                $starTest6 = $iconsURL.'/star_off_48_reduced_with_border.png';
                $oneStarClass = 'cg_backend_star_off';
            }

            if($finalCountSvalue=='' || $finalCountSvalue==null){
                $finalCountSvalue = 0;
            }

            echo "<div><div class='cg_backend_star cg_backend_one_star $oneStarClass' style='cursor:default;'></div></div>";
            echo "";
            echo "<input type='hidden' class='cg_value_origin' value='$countS' >";
            echo "<input type='hidden' class='cg_value_add_one_star cg_input_vars_count cg_disabled_send' value='$addCountS' name='addCountS[$id]'>";


            if($finalCountSvalue<0){
                $finalCountSvalue = 0;
            }

            echo "<div class='cg_rating_value'>".@$finalCountSvalue."</div>";

            if($Manipulate==1){
                $cg_hide = ($addCountS>=1) ? '' : 'cg_hide';
                echo "<div class='cg_rating_value_countR_additional_votes $cg_hide'>".$addCountS."</div>";
            }

            echo '</div>';

            echo "<div class='cg-show-votes'><a class='cg_image_action_href cg_load_backend_link' href='?page=".cg_get_version()."/index.php&image_id=$id&show_votes=true&option_id=$GalleryID'><div class='cg_image_action_span' style='width: 110px;text-align: center;margin-left: 20px;'>Show votes</div></a></div>";

            echo '</div>';

        }
        else if($FbLike==1){

            echo '<div class="cg_backend_info_show_votes_fb_like">';

            echo "<div class='cg-show-votes'><a class='cg_image_action_href cg_load_backend_link' href='?page=".cg_get_version()."/index.php&image_id=$id&show_votes=true&option_id=$GalleryID'><div class='cg_image_action_span' style='width: 110px;text-align: center;margin-left: 20px;'>Show votes</div></a></div>";

            echo '</div>';

        }

        if($CountC>0){ echo "<div style='display: flex;justify-content: center;position: relative;    float: left;width: 160px;margin-top: 15px;margin-bottom: 10px;'><a class=\"cg_image_action_href cg_load_backend_link\" href=\"?page=".cg_get_version()."/index.php&option_id=$GalleryID&show_comments=true&id=$id\"><div class=\"cg_image_action_span cg_image_action_comments\" style='font-size:14px;width:110px;text-align:center;'>Comments (<b>$CountC</b>)</div></a></div>"; }
        else{ echo ""; }

        /*
        if($FbLike==1){
        echo "<div style='display:inline-block;font-size:12px;line-height: 28px;height: 28px;color:#fff;position:relative;width:100px;overflow:hidden;margin-left:5px;' >";
        echo "<div style='z-index:15;border:none;margin: 0;padding 5;height:30px;position:absolute;width:45px;left:4px;top:1px;background-color: #23282D;'>";
        echo "<b>Fb Like:</b>";
        echo "</div>";
        echo "<div style='border:none;margin: 0;padding 0;height:25px;position:absolute;width:200px;top:0px;z-index:0;left:-90px;top:5px;' id='cg_fb_like_div".$realId."'>";
        echo "<iframe src='".$urlForFacebook."'  style='border: none;width:180px;height:50px;overflow:hidden;' scrolling='no' id='cg_fb_like_iframe_gallery".$realId."'  name='cg_fb_like_iframe_gallery".$realId."'></iframe>";
        echo "</div>";
        echo "</div>";
        }*/

        // Berechnung und Anzeige des durchschnittlichen Ratings --- ENDE



        if($Manipulate==1 && $AllowRating==2){
            echo "<div style='' class='cg_manipulate_container'>";


            echo "<div class='cg_manipulate'>";
            echo "<div class='cg_manipulate_adjust'>";

            echo "<span class='cg_manipulate_adjust_one_star'>Manipulation</span>";

            //echo "<select class='cg_manipulate_plus_minus'><option value='+'>+</option><option value='-'>-</option></select>";
            if($addCountS==0){
                $addCountS=0;
            }

            echo "<input type='number' max='9999999' min='-9999999' class='cg_manipulate_countS_input cg_manipulate_plus_value' value='$addCountS'>";
            echo "</div></div>";

            echo '</div>';

        }

        if($Manipulate==1 && (($AllowRating>=12 && $AllowRating<=20))){

            //    echo "<div style='float:left;width:160px;text-align:center;left:0px;'>";


            echo "<input type='hidden' class='cg_value_origin_5_star_count' value='$countR' >";
            echo "<input type='hidden' class='cg_value_origin_5_star_rating' value='$rating' >";
            echo "<input type='hidden' class='cg_value_origin_5_star_countBeforeInput' value='$countR' >";

            for($iR=$AllowRating-10;$iR>=1;$iR--){
                    echo "<input type='hidden' class='cg_value_origin_5_star_addCountR$iR cg_value_origin_5_star_to_cumulate cg_input_vars_count cg_disabled_send' value='".${'addCountR'.$iR}."' name='addCountR".$iR."[$id]' >";
                echo "<input type='hidden' class='cg_value_origin_5_only_value_$iR' value='".${'countR'.$iR.'origin'}."' >";
            }

/*            echo "<input type='hidden' class='cg_value_origin_5_star_addCountR1 cg_value_origin_5_star_to_cumulate cg_input_vars_count cg_disabled_send' value='$addCountR1' name='addCountR1[$id]' >";
            echo "<input type='hidden' class='cg_value_origin_5_only_value_1' value='$countR1origin' >";
            echo "<input type='hidden' class='cg_value_origin_5_star_addCountR2 cg_value_origin_5_star_to_cumulate cg_input_vars_count cg_disabled_send' value='$addCountR2' name='addCountR2[$id]' >";
            echo "<input type='hidden' class='cg_value_origin_5_only_value_2' value='$countR2origin' >";
            echo "<input type='hidden' class='cg_value_origin_5_star_addCountR3 cg_value_origin_5_star_to_cumulate cg_input_vars_count cg_disabled_send' value='$addCountR3' name='addCountR3[$id]' >";
            echo "<input type='hidden' class='cg_value_origin_5_only_value_3' value='$countR3origin' >";
            echo "<input type='hidden' class='cg_value_origin_5_star_addCountR4 cg_value_origin_5_star_to_cumulate cg_input_vars_count cg_disabled_send' value='$addCountR4' name='addCountR4[$id]' >";
            echo "<input type='hidden' class='cg_value_origin_5_only_value_4' value='$countR4origin' >";
            echo "<input type='hidden' class='cg_value_origin_5_star_addCountR5 cg_value_origin_5_star_to_cumulate cg_input_vars_count cg_disabled_send' value='$addCountR5' name='addCountR5[$id]' >";
            echo "<input type='hidden' class='cg_value_origin_5_only_value_5' value='$countR5origin' >";*/

            echo "<div class='cg_manipulate'>";
            echo "<div class='cg_manipulate_adjust'>";

            echo "<span class='cg_manipulate_adjust_five_star'>Manipulation</span>";

            //echo "<select class='cg_manipulate_plus_minus'><option value='+'>+</option><option value='-'>-</option></select>";
            if($addCountS==0){
                $addCountS='';
            }

            // $starOn = $iconsURL.'/star_48_reduced.png';
            // $starOff = $iconsURL.'/star_off_48_reduced.png';

            for($iR=$AllowRating-10;$iR>=1;$iR--){
                echo '<div class="cg_manipulate_container_5_stars cg_hide">';

                echo "<div class='cg_backend_star_number'>".$iR."</div>";
                echo "<div class='cg_backend_star cg_backend_five_star cg_backend_star_on'></div>";
/*                echo "<div class='cg_backend_star cg_backend_five_star cg_backend_star_off'></div>";
                echo "<div class='cg_backend_star cg_backend_five_star cg_backend_star_off'></div>";
                echo "<div class='cg_backend_star cg_backend_five_star cg_backend_star_off'></div>";
                echo "<div class='cg_backend_star cg_backend_five_star cg_backend_star_off'></div>";*/

                echo "<div class='cg_manipulate_5_star_input_div' ><input data-star='$iR' type='number' class='cg_manipulate_5_star_input cg_manipulate_".$iR."_star_number  cg_manipulate_plus_value' max='9999999' min='-9999999'   value='".${'addCountR'.$iR}."'  ></div>";
                echo "</div>";
            }

            /*echo '<div class="cg_manipulate_container_5_stars cg_hide">';

            echo "<div class='cg_backend_star cg_backend_five_star cg_backend_star_on'></div>";
            echo "<div class='cg_backend_star cg_backend_five_star cg_backend_star_off'></div>";
            echo "<div class='cg_backend_star cg_backend_five_star cg_backend_star_off'></div>";
            echo "<div class='cg_backend_star cg_backend_five_star cg_backend_star_off'></div>";
            echo "<div class='cg_backend_star cg_backend_five_star cg_backend_star_off'></div>";

            echo "<div class='cg_manipulate_5_star_input_div' ><input data-star='1' type='number' class='cg_manipulate_5_star_input cg_manipulate_1_star_number  cg_manipulate_plus_value' max='9999999' min='-9999999'   value='$addCountR1'  ></div>";
            echo "</div>";*/

            /*echo '<div class="cg_manipulate_container_5_stars cg_hide">';

            echo "<div class='cg_backend_star cg_backend_five_star cg_backend_star_on'></div>";
            echo "<div class='cg_backend_star cg_backend_five_star cg_backend_star_on'></div>";
            echo "<div class='cg_backend_star cg_backend_five_star cg_backend_star_off'></div>";
            echo "<div class='cg_backend_star cg_backend_five_star cg_backend_star_off'></div>";
            echo "<div class='cg_backend_star cg_backend_five_star cg_backend_star_off'></div>";


            echo "<div class='cg_manipulate_5_star_input_div' ><input data-star='2' type='number' class='cg_manipulate_5_star_input cg_manipulate_2_star_number  cg_manipulate_plus_value' max='9999999' min='-9999999'  value='$addCountR2'  ></div>";
            echo "</div>";*/


/*            echo '<div class="cg_manipulate_container_5_stars cg_hide">';

            echo "<div class='cg_backend_star cg_backend_five_star cg_backend_star_on'></div>";
            echo "<div class='cg_backend_star cg_backend_five_star cg_backend_star_on'></div>";
            echo "<div class='cg_backend_star cg_backend_five_star cg_backend_star_on'></div>";
            echo "<div class='cg_backend_star cg_backend_five_star cg_backend_star_off'></div>";
            echo "<div class='cg_backend_star cg_backend_five_star cg_backend_star_off'></div>";


            echo "<div class='cg_manipulate_5_star_input_div' ><input data-star='3' type='number' class='cg_manipulate_5_star_input cg_manipulate_3_star_number  cg_manipulate_plus_value' max='9999999' min='-9999999'  value='$addCountR3'  ></div>";
            echo "</div>";*/

/*            echo '<div class="cg_manipulate_container_5_stars cg_hide">';

            echo "<div class='cg_backend_star cg_backend_five_star cg_backend_star_on'></div>";
            echo "<div class='cg_backend_star cg_backend_five_star cg_backend_star_on'></div>";
            echo "<div class='cg_backend_star cg_backend_five_star cg_backend_star_on'></div>";
            echo "<div class='cg_backend_star cg_backend_five_star cg_backend_star_on'></div>";
            echo "<div class='cg_backend_star cg_backend_five_star cg_backend_star_off'></div>";


            echo "<div class='cg_manipulate_5_star_input_div' ><input data-star='4' type='number' class='cg_manipulate_5_star_input cg_manipulate_4_star_number  cg_manipulate_plus_value' max='9999999' min='-9999999'  value='$addCountR4'  ></div>";
            echo "</div>";*/

/*            echo '<div class="cg_manipulate_container_5_stars cg_hide">';

            echo "<div class='cg_backend_star cg_backend_five_star cg_backend_star_on'></div>";
            echo "<div class='cg_backend_star cg_backend_five_star cg_backend_star_on'></div>";
            echo "<div class='cg_backend_star cg_backend_five_star cg_backend_star_on'></div>";
            echo "<div class='cg_backend_star cg_backend_five_star cg_backend_star_on'></div>";
            echo "<div class='cg_backend_star cg_backend_five_star cg_backend_star_on'></div>";

            echo "<div class='cg_manipulate_5_star_input_div' ><input data-star='5' type='number' class='cg_manipulate_5_star_input cg_manipulate_5_star_number  cg_manipulate_plus_value' max='9999999' min='-9999999'  value='$addCountR5'  ></div>";
            echo "</div>";*/



            echo "</div>";
            echo "</div>";


        }

        // Link zum Wordpress User in WP Management

        if($WpUserId>0){

            if(!empty($allWpUsersByIdArray[$WpUserId])){

                $cgAddedByGoogleUser = '';

                if(!empty($googleUsersArray[$WpUserId])){
                    $cgAddedByGoogleUser = "<div class='cg_added_by_google_user'></div>";
                }

                echo "<div class='cg_backend_info_user_link_container'>";
                echo $cgAddedByGoogleUser;
                echo "<span style='margin-bottom: 4px !important;'>Added by</span><a class=\"cg_image_action_href cg_load_backend_link\" href='?page=".cg_get_version()."/index.php&users_management=true&option_id=$GalleryID&wp_user_id=".$allWpUsersByIdArray[$WpUserId]['ID']."'>
<div class=\"cg_image_action_span cg_for_id_wp_username_by_search_sort\" style='width:110px;margin-left:20px;text-align:center;overflow:hidden;text-overflow: ellipsis;'>".$allWpUsersByIdArray[$WpUserId]['user_login']."</div></a>";

                if(in_array($WpUserId,$wpUsersIdsWithNotConfirmedMailArray)){
                    echo "<div style='margin-top:7px;font-weight:600;'>Mail not confirmed</div>";
                }

                echo '</div>';
            }
        }
        // Link zum Wordpress User in WP Management ---- ENDE

        echo "</div>";


        /*	echo "<div id='cg_answerJPG' style='position:absolute;margin-right:35px;width:460px;background-color:white;border:1px solid;padding:5px;display:none;'>";
    echo "This allows you to restrict the resolution of the pictures which will be uploaded in frontend. It depends on your web hosting provider how big resolution ca be be for uploaded pics.";
    echo " If your webhosting service is not so powerfull then you should use this restriction.</div>";*/

        echo "<div class='cg_fields_div'>";

        //print_r($selectUpload);

        // FELDBENENNUNGEN

        // 1 = Feldtyp
        // 2 = Feldnummer
        // 3 = Feldtitel
        // 4 = Feldinhalt
        // 5 = Feldkrieterium1
        // 6 = Feldkrieterium2
        // 7 = Felderfordernis

        $r = 0; // Notwendig zur Überprüfung ab wann das dritte Feld versteckt wird. ACHTUNG: Bild-Uploadfeld immer dabei, dasswegen r>=4 zum Schluss.

        if ($selectFormInput == true OR $optionsSQL->FbLike==1 OR $FbLikeOnlyShare==1) {

            if(!empty($selectContentFieldArray)){
                foreach($selectContentFieldArray as $key => $formvalue){

                    // 1. Feld Typ
                    // 2. ID des Feldes in F_INPUT
                    // 3. Feld Reihenfolge
                    // 4. Feld Content

                    if(!isset($fieldtype)){
                        $fieldtype = '';
                    }

                    if(@$formvalue=='text-f'){$fieldtype="nf"; $i=1; continue;}
                    if(@$fieldtype=="nf" AND $i==1){$formFieldId=$formvalue; $i=2; continue;}
                    if(@$fieldtype=="nf" AND $i==2){$fieldOrder=$formvalue; $i=3; continue;}
                    if (@$fieldtype=="nf" AND $i==3) {

                        //$getEntries = $wpdb->get_var( "SELECT Short_Text FROM $tablenameentries WHERE pid='$id' AND f_input_id = '$formFieldId'");

                        /*							$getEntries = $wpdb->get_var( $wpdb->prepare(
                                                "
                                                    SELECT Short_Text
                                                    FROM $tablenameentries
                                                    WHERE pid = %d and f_input_id = %d
                                                ",
                                                $id,$formFieldId
                                                ) );*/


                        $formvalue = html_entity_decode(stripslashes($formvalue));
                        $getEntries1 = html_entity_decode(stripslashes($allEntriesByImageIdArrayWithContent[$id][$formFieldId]['Content']));

                        // Prüfen ob das Feld im Slider angezeigt werden soll
                        if($AllowGalleryScript==1){
                            if(array_search($formFieldId, @$ShowSliderInputID)){$checked='checked';}
                            else{$checked='';}
                        }

                        echo "<div style='width:540px;' class='cg_image_title_container' >";
                        echo "$formvalue:<br/>";
                        //echo "$formFieldId:<br/>";
                        echo "<input type='text' value='$getEntries1' name='content[$id][$formFieldId][short-text]'  maxlength='1000' class='cg_image_title cg_short_text cg_input_vars_count cg_disabled_send cg_input_by_search_sort_$formFieldId'>";
                        echo "<img src='$titleIcon' title='Insert original WordPress title' alt='Insert original WordPress title' class='cg_title_icon' />";
                        echo "<input type='hidden' class='post_title' value='$post_title' >";

                        //echo "$Use_as_URL_id";
                        //echo "<br>$formFieldId";

                        if(@$Use_as_URL_id==$formFieldId AND $ForwardToURL==1){

                            //echo "&nbsp;&nbsp;&nbsp;<strong>URL</strong>";

                        }
                        else{
                            /*if($AllowGalleryScript==1){
                            echo "&nbsp;&nbsp;&nbsp;<input type='checkbox' class='cg_field_$formFieldId' name='cg_f_input_id[$formFieldId]' title='This field will appear in slider if you hook it.' $checked>";
                            }*/
                        }
                        echo "</div>";

                        $fieldtype='';

                        $i=0;

                    }

                    if(@$formvalue=='date-f'){$fieldtype="dt"; $i=1; continue;}
                    if(@$fieldtype=="dt" AND $i==1){$formFieldId=$formvalue; $i=2; continue;}
                    if(@$fieldtype=="dt" AND $i==2){$fieldOrder=$formvalue; $i=3; continue;}
                    if (@$fieldtype=="dt" AND $i==3) {

                        //$getEntries = $wpdb->get_var( "SELECT Short_Text FROM $tablenameentries WHERE pid='$id' AND f_input_id = '$formFieldId'");

                        /*							$getEntries = $wpdb->get_var( $wpdb->prepare(
                                                "
                                                    SELECT Short_Text
                                                    FROM $tablenameentries
                                                    WHERE pid = %d and f_input_id = %d
                                                ",
                                                $id,$formFieldId
                                                ) );*/

                        $formvalue = html_entity_decode(stripslashes($formvalue));
                        $getEntries1 = html_entity_decode(stripslashes($allEntriesByImageIdArrayWithContent[$id][$formFieldId]['Content']));

                        $newDateTimeString = '';
                        $dtFormatOriginal = $dateFieldFormatTypesArray[$formFieldId];

                        if(!empty($getEntries1) AND $getEntries1!='0000-00-00 00:00:00'){

                            try {

                                $dtFormat = $dateFieldFormatTypesArray[$formFieldId];

                                $dtFormat = str_replace('YYYY','Y',$dtFormat);
                                $dtFormat = str_replace('MM','m',$dtFormat);
                                $dtFormat = str_replace('DD','d',$dtFormat);
                                $newDateTimeObject = DateTime::createFromFormat("Y-m-d H:i:s",$getEntries1);

                                if(is_object($newDateTimeObject)){
                                    $newDateTimeString = $newDateTimeObject->format("$dtFormat");
                                }

                            }catch (Exception $e) {

                                //echo $e->getMessage();
                                $newDateTimeString = '';

                            }

                        }

                        if(!empty($getEntries1) AND $getEntries1!='0000-00-00 00:00:00' AND empty($newDateTimeObject)){// is false if not worked
                            $dtFormatOriginal = 'YYYY-MM-DD';
                        }

                        echo "<div style='width:540px;' class='cg_image_title_container' >";
                        echo "$formvalue:<br/>";
                        //echo "$formFieldId:<br/>";
                        echo "<input type='text' value='$newDateTimeString' autocomplete='off' name='content[$id][$formFieldId][date-field]'  maxlength='1000' class='cg_image_title cg_short_text cg_input_date_class cg_input_vars_count cg_input_by_search_sort_$formFieldId'>";
                        echo "<input type='hidden' value='$dtFormatOriginal' class='cg_date_format'>";
                        //echo "$Use_as_URL_id";
                        //echo "<br>$formFieldId";

                        echo "</div>";

                        $fieldtype='';

                        $i=0;

                    }


                    // 1. Feld Typ
                    // 2. ID des Feldes in F_INPUT
                    // 3. Feld Reihenfolge
                    // 4. Feld Content


                    if(@$formvalue=='url-f'){$fieldtype="url"; $i=1; continue;}
                    if(@$fieldtype=="url" AND $i==1){$formFieldId=$formvalue; $i=2; continue;}
                    if(@$fieldtype=="url" AND $i==2){$fieldOrder=$formvalue; $i=3; continue;}
                    if (@$fieldtype=="url" AND $i==3) {

                        //$getEntries = $wpdb->get_var( "SELECT Short_Text FROM $tablenameentries WHERE pid='$id' AND f_input_id = '$formFieldId'");

                        /*                                $getEntries = $wpdb->get_var( $wpdb->prepare(
                                                    "
                                                        SELECT Short_Text
                                                        FROM $tablenameentries
                                                        WHERE pid = %d and f_input_id = %d
                                                    ",
                                                    $id,$formFieldId
                                                    ) );*/


                        $formvalue = html_entity_decode(stripslashes($formvalue));
                        $getEntries1 = html_entity_decode(stripslashes($allEntriesByImageIdArrayWithContent[$id][$formFieldId]['Content']));

                        // Prüfen ob das Feld im Slider angezeigt werden soll
                        if($AllowGalleryScript==1){
                            if(array_search($formFieldId, @$ShowSliderInputID)){$checked='checked';}
                            else{$checked='';}
                        }

                        echo "<div style='width:540px;' class='cg_image_title_container' >";
                        echo "$formvalue:<br/>";
                        //echo "$formFieldId:<br/>";
                        echo "<input type='text' value='$getEntries1' name='content[$id][$formFieldId][short-text]'  style='width: 500px;' placeholder='www.example.com' maxlength='1000' class='cg_image_title cg_short_text cg_input_vars_count cg_input_by_search_sort_$formFieldId'>";
                        //   echo "<img src='$titleIcon' title='Insert original WordPress title' alt='Insert original WordPress title' class='cg_title_icon' />";
                        //    echo "<input type='hidden' class='post_title' value='$post_title' >";

                        //echo "$Use_as_URL_id";
                        //echo "<br>$formFieldId";

                        if(@$Use_as_URL_id==$formFieldId AND $ForwardToURL==1){

                            //echo "&nbsp;&nbsp;&nbsp;<strong>URL</strong>";

                        }
                        else{
                            /*if($AllowGalleryScript==1){
                            echo "&nbsp;&nbsp;&nbsp;<input type='checkbox' class='cg_field_$formFieldId' name='cg_f_input_id[$formFieldId]' title='This field will appear in slider if you hook it.' $checked>";
                            }*/
                        }
                        echo "</div>";

                        $fieldtype='';

                        $i=0;

                    }

                    if(@$formvalue=='select-f'){$fieldtype="se"; $i=1; continue;}
                    if(@$fieldtype=="se" AND $i==1){$formFieldId=$formvalue; $i=2; continue;}
                    if(@$fieldtype=="se" AND $i==2){$fieldOrder=$formvalue; $i=3; continue;}
                    if (@$fieldtype=="se" AND $i==3) {

                        //$getEntries = $wpdb->get_var( "SELECT Short_Text FROM $tablenameentries WHERE pid='$id' AND f_input_id = '$formFieldId'");

                        /*							$getEntries = $wpdb->get_var( $wpdb->prepare(
                                                "
                                                    SELECT Short_Text
                                                    FROM $tablenameentries
                                                    WHERE pid = %d and f_input_id = %d
                                                ",
                                                $id,$formFieldId
                                                ) );*/


                        $formvalue = html_entity_decode(stripslashes($formvalue));
                        $getEntries1 = html_entity_decode(stripslashes($allEntriesByImageIdArrayWithContent[$id][$formFieldId]['Content']));

                        // Prüfen ob das Feld im Slider angezeigt werden soll
                        if($AllowGalleryScript==1){
                            if(array_search($formFieldId, @$ShowSliderInputID)){$checked='checked';}
                            else{$checked='';}
                        }

                        echo "<div style='width:540px;' class='cg_image_title_container'>";
                        echo "$formvalue:<br/>";
                        //echo "$formFieldId:<br/>";
                        echo "<input type='text' value='$getEntries1' name='content[$id][$formFieldId][short-text]' style='width: 500px;' maxlength='1000' class='cg_image_title cg_short_text cg_input_vars_count cg_disabled_send cg_input_by_search_sort_$formFieldId'>";
                        echo "<img src='$titleIcon' title='Insert original WordPress title' alt='Insert original WordPress title' class='cg_title_icon' />";
                        echo "<input type='hidden' class='post_title' value='$post_title' >";

                        //echo "$Use_as_URL_id";
                        //echo "<br>$formFieldId";

                        if(@$Use_as_URL_id==$formFieldId AND $ForwardToURL==1){

                            echo "&nbsp;&nbsp;&nbsp;<strong>URL</strong>";

                        }
                        else{
                            /*if($AllowGalleryScript==1){
                            echo "&nbsp;&nbsp;&nbsp;<input type='checkbox' class='cg_field_$formFieldId' name='cg_f_input_id[$formFieldId]' title='This field will appear in slider if you hook it.' $checked>";
                            }*/
                        }
                        echo "</div>";

                        $fieldtype='';

                        $i=0;

                    }

                    if(@$formvalue=='selectc-f'){$fieldtype="sec"; $i=1; continue;}
                    if(@$fieldtype=="sec" AND $i==1){$formFieldId=$formvalue; $i=2; continue;}
                    if(@$fieldtype=="sec" AND $i==2){$fieldOrder=$formvalue; $i=3; continue;}
                    if (@$fieldtype=="sec" AND $i==3) {

                        if(!empty($categories)){
                            //$getEntries = $wpdb->get_var( "SELECT Short_Text FROM $tablenameentries WHERE pid='$id' AND f_input_id = '$formFieldId'");

                            /*                            $getEntries = $wpdb->get_var( $wpdb->prepare(
                                                        "
                                                        SELECT Short_Text
                                                        FROM $tablenameentries
                                                        WHERE pid = %d and f_input_id = %d
                                                    ",
                                                        $id,$formFieldId
                                                    ) );*/


                            $formvalue = html_entity_decode(stripslashes($formvalue));
                            //                            $getEntries1 = html_entity_decode(stripslashes($getEntries));

                            // Prüfen ob das Feld im Slider angezeigt werden soll
                            /*                            if($AllowGalleryScript==1){
                                                        if(array_search($formFieldId, @$ShowSliderInputID)){$checked='checked';}
                                                        else{$checked='';}
                                                    }*/

                            echo "<div style='width:540px;' >";
                            echo "$formvalue:<br/>";
                            //echo "$formFieldId:<br/>";
                            //  echo "<input type='hidden' name='content[]' value='$id'>";
                            //  echo "<input type='hidden' name='content[]' value='$formFieldId'>";
                            //  echo "<input type='hidden' name='content[]' value='$fieldOrder'>";
                            echo "<select name='imageCategory[$id]' class='cg_category_select cg_input_vars_count cg_disabled_send cg_select_by_search_sort_$formFieldId'>";
                            echo "<option value='0'>Select category</option>";

                            $selectedCat = '';

                            foreach($categories as $category){

                                if($imageCategory==$category->id){
                                    $selectedCat = 'selected';
                                    echo "<option value='".$category->id."' $selectedCat>".$category->Name."</option>";
                                }
                                else{
                                    echo "<option value='".$category->id."' >".$category->Name."</option>";
                                }
                            }

                            echo "</select>";



                            // echo "<input type='hidden' name='content[]' value='selectc-f'>";
                            //  echo "<input type='text' value='$getEntries1' name='content[]'  style='width: 500px;' maxlength='1000' class='cg_image_title'>";
                            // echo "<img src='$titleIcon' title='Insert original WordPress title' alt='Insert original WordPress title' class='cg_title_icon' />";
                            ///echo "<input type='hidden' class='post_title' value='$post_title' >";

                            //echo "$Use_as_URL_id";
                            //echo "<br>$formFieldId";

                            if(@$Use_as_URL_id==$formFieldId AND $ForwardToURL==1){

                                echo "&nbsp;&nbsp;&nbsp;<strong>URL</strong>";

                            }
                            else{
                                /*if($AllowGalleryScript==1){
                                echo "&nbsp;&nbsp;&nbsp;<input type='checkbox' class='cg_field_$formFieldId' name='cg_f_input_id[$formFieldId]' title='This field will appear in slider if you hook it.' $checked>";
                                }*/
                            }
                            echo "</div>";

                            $fieldtype='';

                            $i=0;

                        }
                    }

                    if($formvalue=='email-f'){@$fieldtype="ef";  $i=1; continue;}
                    if(@$fieldtype=="ef" AND $i==1){$formFieldId=$formvalue; $i=2; continue;}
                    if(@$fieldtype=="ef" AND $i==2){$fieldOrder=$formvalue; $i=3; continue;}
                    if (@$fieldtype=='ef' AND $i==3) {

                        //$getEntries = $wpdb->get_var( "SELECT Short_Text FROM $tablenameentries WHERE pid='$id' AND f_input_id = '$formFieldId'");

                        $emailStatus = true;
                        $emailStatusText = 'Not confirmed';

                        if(!empty($WpUserId) AND !empty($allWpUsersByIdArray[$WpUserId])){// check for sure both, because user might be deleted
                            //$getEntries = $wpUser->user_email;

                            $emailStatusText = 'Confirmed (registered user)';
                            $mailReadonly = "readonly";
                            $registeredUserMail = "(registered user email)";
                        }
                        else{

                            /*								$getEntries = $wpdb->get_row( $wpdb->prepare(
                                                        "
                                                            SELECT *
                                                            FROM $tablenameentries
                                                            WHERE pid = %d and f_input_id = %d
                                                        ",
                                                        $id,$formFieldId
                                                        ) );*/
                            $getEntriesMail = html_entity_decode(stripslashes($allEntriesByImageIdArrayWithContent[$id][$formFieldId]['Content']));
                            $getEntriesConfMailId = html_entity_decode(stripslashes($allEntriesByImageIdArrayWithContent[$id][$formFieldId]['ConfMailId']));

                            $mailReadonly = "readonly";
                            $registeredUserMail = "";

                            if(!empty($getEntriesMail)){
                                if($getEntriesConfMailId>0){
                                    $emailStatusText = 'Confirmed (not registered user)';
                                }
                            }

                        }

                        // Prüfen ob das Feld im Slider angezeigt werden soll
                        if($AllowGalleryScript==1){
                            if(array_search($formFieldId, @$ShowSliderInputID)){$checked='checked';}
                            else{$checked='';}
                        }

                        $formvalue = html_entity_decode(stripslashes($formvalue));

                        echo "<div style='width:540px;'>";
                        echo "$formvalue $registeredUserMail:<br/>";
                        //echo "$formFieldId:<br/>";
                        //echo "<input type='text' value='$getEntriesMail' name='content[$id][$formFieldId][short-text]'  style='width: 500px;' class='email cg_short_text'  maxlength='1000' $mailReadonly>";
                        echo "<input type='text' value='$getEntriesMail' style='width: 500px;' class='email cg_short_text cg_input_by_search_sort_$formFieldId'  maxlength='1000' $mailReadonly >";

                        /*if($AllowGalleryScript==1){
                        echo "&nbsp;&nbsp;&nbsp;<input type='checkbox' class='cg_field_$formFieldId' name='cg_f_input_id[$formFieldId]' title='This field will appear in slider if you hook it.' $checked>";
                        }*/
                        echo "</div>";

                        $fieldtype='';

                        $i=0;

                    }

                    if($formvalue=='check-f'){@$fieldtype="cb";  $i=1; continue;}// Agreement field!
                    if(@$fieldtype=="cb" AND $i==1){$formFieldId=$formvalue; $i=2; continue;}
                    if(@$fieldtype=="cb" AND $i==2){$fieldOrder=$formvalue; $i=3; continue;}
                    if(@$fieldtype=='cb' AND $i==3) {

                        //$getEntries = $wpdb->get_var( "SELECT Short_Text FROM $tablenameentries WHERE pid='$id' AND f_input_id = '$formFieldId'");

                        $getEntries1 = html_entity_decode(stripslashes($allEntriesByImageIdArrayWithContent[$id][$formFieldId]['Content']));
                        $getEntriesChecked = html_entity_decode(stripslashes($allEntriesByImageIdArrayWithContent[$id][$formFieldId]['Checked']));

                        if(!empty($getEntries1)){

                            $formvalue = html_entity_decode(stripslashes($formvalue));

                            $checked = '';
                            $checkedStatus = '';
                            if($getEntriesChecked==1){
                                $checked = 'checked';
                                $checkedStatus = 'checked';
                            }else{
                                $checked = '';
                                $checkedStatus = 'not checked';
                            }

                            echo "<div style='width:540px;'>";
                            echo "$formvalue:<br/>";
                            echo "<input style='width: unset !important;' type='checkbox' $checked disabled> $checkedStatus";
                            echo "</div>";

                        }

                        $fieldtype='';

                        $i=0;


                    }

                    if($formvalue=='comment-f'){$fieldtype="kf"; $i=1; continue;}
                    if($fieldtype=="kf" AND $i==1){$formFieldId=$formvalue; $i=2; continue;}
                    if($fieldtype=="kf" AND $i==2){$fieldOrder=$formvalue; $i=3; continue;}
                    if ($fieldtype=='kf' AND $i==3) {

                        //$getEntries = $wpdb->get_var( "SELECT Long_Text FROM $tablenameentries WHERE pid='$id' AND f_input_id = '$formFieldId'");

                        /*							$getEntries = $wpdb->get_var( $wpdb->prepare(
                                                "
                                                    SELECT Long_Text
                                                    FROM $tablenameentries
                                                    WHERE pid = %d and f_input_id = %d
                                                ",
                                                $id,$formFieldId
                                                ) );*/

                        $formvalue = html_entity_decode(stripslashes($formvalue));
                        $getEntries1 = html_entity_decode(stripslashes($allEntriesByImageIdArrayWithContent[$id][$formFieldId]['Content']));

                        // Prüfen ob das Feld im Slider angezeigt werden soll
                        if($AllowGalleryScript==1){
                            if(array_search($formFieldId, @$ShowSliderInputID)){$checked='checked';}
                            else{$checked='';}
                        }

                        echo "<div style='width:540px;' class='cg_image_description_container cg_image_excerpt_container'>";
                        echo "$formvalue:<br/>";
                        //echo "$formFieldId:<br/>";
                        echo "<textarea name='content[$id][$formFieldId][long-text]' rows='4' maxlength='10000' class='cg_image_description cg_image_excerpt cg_long_text cg_input_vars_count cg_disabled_send'>$getEntries1</textarea>";
                        echo "<div class='cg_comment_icons_div'>";
                        echo "<img src='$descriptionIcon' title='Insert original WordPress description if exists' alt='Insert original WordPress description' class='cg_description_icon' />";
                        echo "<img src='$excerptIcon' title='Insert original WordPress excerpt if exists' alt='Insert original WordPress excerpt if exists' class='cg_excerpt_icon' />";
                        echo "<input type='hidden' class='post_description' value='$post_description' >";
                        echo "<input type='hidden' class='post_excerpt' value='$post_excerpt' >";
                        echo "</div>";


                        /*if($AllowGalleryScript==1){
                        echo "<input type='checkbox' class='cg_field_$formFieldId' name='cg_f_input_id[$formFieldId]' title='This field will appear in slider if you hook it.' style='float:right;margin-right:11px;margin-top:6px;' $checked>";
                        }*/
                        //echo '<div id="cg_questionJPG" style="display:inline;"><p style="font-size:18px;display:inline;">&nbsp;<a><b>?</b></a></p></div>';
                        echo "</div>";

                        $fieldtype='';

                        $i=0;

                    }


                }
            }

            if($Informed!=1){// if informed then cg_email has not to be send!
                echo "<input type='hidden' value='$getEntriesMail' name='cg_email[$id]'  class='email-clone cg_input_vars_count' >";
                echo "<input type='hidden' value='$NamePic' name='cg_image_name[$id]'  class='cg_input_vars_count'  >";
            }

            if($optionsSQL->FbLike==1 || $FbLikeOnlyShare == 1){

                if(!empty($fbLikeContentArray)){

                    if(!empty($selectContentFieldArray)){
                        echo "<hr class='cg_fields_div_divider'>";
                    }

                    $valueTitle = '';
                    $valueDescription = '';

                    if(!empty($fbLikeContentArray[$id])){
                        if(!empty($fbLikeContentArray[$id]['title'])){

                            $valueTitle = $fbLikeContentArray[$id]['title'];

                        }
                        if(!empty($fbLikeContentArray[$id]['description'])){

                            $valueDescription = $fbLikeContentArray[$id]['description'];

                        }
                    }

                    echo "<div style='width:540px;' class='cg_image_title_container' >";

                    echo "Facebook share button title:<br/>";
                    echo "<input type='text' value='".$valueTitle."' name='fbcontent[$id][title]'  maxlength='1000' class='cg_image_title cg_input_vars_count'>";
                    $baseUrlFacebook=$uploadFolder['basedir'].'/contest-gallery/gallery-id-'.$GalleryID.'/'.$Timestamp."_".$NamePic."413.html";
                    echo "<input type='hidden' value='".$baseUrlFacebook."' name='fbcontent[$id][baseUrlForFacebook]' class='cg_input_vars_count'>";
                    echo "<img src='$titleIcon' title='Insert original WordPress title' alt='Insert original WordPress title' class='cg_title_icon' />";
                    echo "<input type='hidden' class='post_title' value='$post_title' >";
                    echo "</div>";

                    echo "<div style='width:540px;' class='cg_image_description_container cg_facebook_description' >";

                    if((float)$optionsSQL->Version<10.9825){
                        echo "Facebook share button description: <span class=\"cg-info-icon\">info</span>
                                <div class=\"cg-info-container cg-info-container-facebook-description\" style=\"top: 21px;left: 38px;display: none;\">Can be only shown for images<br>added since plugin version 10.9.8.2.3<br>In general description appears with a delay after upload</div><br/>";
                    }else{
                        echo "Facebook share button description: <span class=\"cg-info-icon\">info</span>
                                <div class=\"cg-info-container cg-info-container-facebook-description\" style=\"top: 21px;left: 38px;display: none;\">In general description appears with a delay after upload</div><br/>";
                    }

                    echo "<textarea name='fbcontent[$id][description]'  maxlength='10000' rows='4' class='cg_image_description cg_image_excerpt cg_input_vars_count'>$valueDescription</textarea>";
                    echo "<div class='cg_comment_icons_div'>";
                    echo "<img src='$descriptionIcon' title='Insert original WordPress description if exists' alt='Insert original WordPress description' class='cg_description_icon' />";
                    echo "<img src='$excerptIcon' title='Insert original WordPress excerpt if exists' alt='Insert original WordPress excerpt if exists' class='cg_excerpt_icon' />";
                    echo "<input type='hidden' class='post_description' value='$post_description' >";
                    echo "<input type='hidden' class='post_excerpt' value='$post_excerpt' >";
                    echo "</div>";
                    echo "</div>";

                }

            }

            echo "<hr class='cg_fields_div_divider' style='margin-bottom: 15px;'>";

            echo "<a class=\"cg_image_action_href cg_fields_div_add_fields\" href='?page=".cg_get_version()."/index.php&define_upload=true&option_id=$GalleryID'><span class=\"cg_image_action_span\">Add fields</span></a>";

            if(function_exists('exif_read_data')){

                if(!empty($exifData)){
                    $exifData = unserialize($exifData);
                }else{
                    $exifData = false;
                }

                echo "<hr class='cg_fields_div_divider' style='margin-bottom: 15px;margin-top: 15px;'>";

                if($ImgType=='jpg' OR $ImgType=='jpeg' OR $ImgType=='png' OR $ImgType=='gif' OR $ImgType=='ico'){
                    echo '<div style="width:505px;" class="cg_image_title_container">Available EXIF data:';
                    if(!$exifData){
                        echo '<br>Image has no EXIF data';
                    }else{
                        echo '<div class="cg-center-image-exif-data">';

                        if(!empty($exifData['DateTimeOriginal'])){
                            $DateTimeOriginal = $exifData['DateTimeOriginal'];
                            $DateTimeOriginal = explode(' ',$DateTimeOriginal);
                            $DateTimeOriginal = $DateTimeOriginal[0];
                            $DateTimeOriginal = str_replace(':','-',$DateTimeOriginal);
                            echo '<div class="cg-exif cg-exif-aperturefnumber cg-exif '.$cgProFalse.'"><span class="cg-exif-date-time-original-img cg-exif-img"></span><span class="cg-exif-aperturefnumber-text cg-exif-text">'.$DateTimeOriginal.'</span></div>';
                        }

                        if(!empty($exifData['MakeAndModel'])){// Make And Model or only Model might be available
                            echo '<div class="cg-exif cg-exif-date-time-original"><span class="cg-exif-model-img cg-exif-img"></span><span class="cg-exif-date-time-original-text cg-exif-text">'.$exifData['MakeAndModel'].'</span></div>';
                        } else if(!empty($exifData['Model'])){// Make And Model or only Model might be available
                            echo '<div class="cg-exif cg-exif-model"><span class="cg-exif-model-img cg-exif-img"></span><span class="cg-exif-model-text cg-exif-text">'.$exifData['Model'].'</span></div>';
                        }
                        if(!empty($exifData['ApertureFNumber'])){
                            echo '<div class="cg-exif cg-exif-aperturefnumber cg-exif"><span class="cg-exif-aperturefnumber-img cg-exif-img"></span><span class="cg-exif-aperturefnumber-text cg-exif-text">'.$exifData['ApertureFNumber'].'</span></div>';
                        }
                        if(!empty($exifData['ExposureTime'])){
                            echo '<div class="cg-exif cg-exif-exposuretime cg-exif"><span class="cg-exif-exposuretime-img cg-exif-img"></span><span class="cg-exif-exposuretime-text cg-exif-text">'.$exifData['ExposureTime'].'</span></div>';
                        }
                        if(!empty($exifData['ISOSpeedRatings'])){
                            echo '<div class="cg-exif cg-exif-isospeedratings cg-exif"><span class="cg-exif-isospeedratings-img cg-exif-img"></span><span class="cg-exif-isospeedratings-text cg-exif-text">'.$exifData['ISOSpeedRatings'].'</span></div>';
                        }
                        if(!empty($exifData['FocalLength'])){
                            echo '<div class="cg-exif cg-exif-focallength cg-exif"><span class="cg-exif-focallength-img cg-exif-img"></span><span class="cg-exif-focallength-text cg-exif-text">'.$exifData['FocalLength'].'</span></div>';
                        }
                        echo '</div>';
                    }

                    echo '</div>';
                }

            }

            if ($r>=4) {
                echo "</div>"; //Bild-Uploadfeld immer dabei, dasswegen r>=4 zum Schluss.
            }

            else{

                echo "&nbsp;";

            }



        }

        else{

            echo "&nbsp;";

        }

        echo "</div>";
        echo "<div class='cg_backend_status_container'>";


        if($Active == 1){
            $Status = 'cg_status_activated';
        }
        else{
            $Status = 'cg_status_deactivated';
        }

        echo "<div class='informdiv $Status' style='margin-bottom:18px;'>";

        // Überprüfe ob schon aktiviert ist oder nicht

        //echo "$Active";

       // if ($Active == 1) {echo 'Select:';
       //     echo '<input type="checkbox" class="cg_image_checkbox" value="'. $id .'" name="active['.$id.']"  style="float:right;margin: 2px 20px 0 0;">';
            //echo '<input type="hidden" class="deactivate_'. $id .'" value="'. $id .'"  name="deactivate['.$id.']" disabled >';
            //echo "<input type='hidden' name='active[$id]' value=\"$id\" class='image-delete' >";
    //    } // Beim Anklicken erscheinen Felder zum Deaktivieren
       // else{echo 'Select:';
            //'<input type="checkbox" class="1activate_'. $id .'" value="'. $id .'" style="float:right;margin: 2px 20px 0 0;">';
        //    echo '<input type="checkbox" class="cg_image_checkbox" value="'. $id .'" name="active['.$id.']" style="float:right;margin: 2px 20px 0 0;">';
            //echo '<input type="hidden" class="deactivate_'. $id .'" value="'. $id .'" name="deactivate['.$id.']" >';
     //       //echo "<input type='hidden' disabled name='active[$id]' value=\"$id\" class='image-delete' >";
    //    } // Beim Anklicken erscheinen Felder zum Aktivieren

        // Überprüfe ob schon aktiviert ist oder nicht --- ENDE


        if($Active == 1){
            echo "<div class='cg_status_activated cg_status' style=\"
    margin-bottom: 41px;
\"><div>ACTIVE</div></div>";
        }
        else{
            echo "<div class='cg_status_deactivated cg_status' style=\"
    margin-bottom: 41px;
\"><div>INACTIVE</div></div>";
        }

        // Check if user should be informed or is informed

        $ActiveStatus = (empty($Active)) ? '' : 'cg_hide';
        $ActiveStatusCheckbox = (!empty($Active)) ? '' : 'disabled';
        $DeactivateStatus = (empty($Active)) ? 'cg_hide' : '';
        $DeactivateStatusCheckbox = (!empty($Active)) ? 'disabled' : '';
        $WinnerStatus = (!empty($Winner)) ? 'cg_status_winner_true' : 'cg_status_winner_false';
        $WinnerText = (!empty($Winner)) ? 'Not winner' : 'Winner';
        $WinnerName = (!empty($Winner)) ? 'cg_winner_not' : 'cg_winner';

        echo '<div class="cg_image_checkbox cg_status_winner '.$WinnerStatus.'" style="margin-bottom: 0;">
<div class="cg_image_checkbox_action">'.$WinnerText.'</div>
<div class="cg_image_checkbox_icon" ></div>
<input type="hidden" class="cg_status_winner_checkbox cg_input_vars_count" name="'.$WinnerName.'['.$id.']" disabled value="'.$id.'">
</div>';
        echo '<div style="padding-top:2px;position: relative;margin-bottom: 30px;text-align:center;"><span class="cg-info-icon">info</span>
    <span class="cg-info-container cg-info-container-gallery-user" style="top: 22px; margin-left: -128px; display: none;">Use cg_gallery_winner shortcode to display only winners</span>
    </div>';

if($Active!=1){
    echo '<div class="cg_image_action_href cg_image_checkbox cg_image_checkbox_activate '.$ActiveStatus.'">
<div class="cg_image_checkbox_action" >Activate</div>
<div class="cg_image_checkbox_icon"></div>
<input type="hidden" class="cg_image_checkbox_checkbox cg_input_vars_count"  disabled name="cg_activate['.$id.']" value="'.$id.'">
</div>';
}else{
    echo '<div class="cg_image_action_href cg_image_checkbox cg_image_checkbox_deactivate '.$DeactivateStatus.'">
<div class="cg_image_checkbox_action" >Deactivate</div>
<div class="cg_image_checkbox_icon"></div>
<input type="hidden" class="cg_image_checkbox_checkbox cg_input_vars_count" disabled name="cg_deactivate['.$id.']" value="'.$id.'">
</div>';
}


echo '<div class="cg_image_action_href cg_image_checkbox cg_image_checkbox_delete" style="margin-bottom: 40px;">
<div class="cg_image_checkbox_action">Delete</div>
<div class="cg_image_checkbox_icon" style="margin-left: 50px;"></div>
<input type="hidden" class="cg_image_checkbox_checkbox cg_input_vars_count cg_delete"  disabled name="cg_delete['.$id.']" value="'.$id.'">
</div>';
/*
echo '<div class="cg_image_action_href cg_image_checkbox cg_image_checkbox_move" >
<div class="cg_image_checkbox_action">Move</div>
<div class="cg_image_checkbox_icon" style="margin-left: 50px;"></div>
<input type="hidden" class="cg_image_checkbox_checkbox cg_input_vars_count cg_move"  disabled name="cg_move['.$id.']" value="'.$id.'">
</div>';*/

if($countSelectSQL>1){
    echo "<div class=\"cg_image_action_href cg_go_to_save_button\" style=\"/* float:right; */width: 100px;\"><div class=\"cg_image_action_span\" style=\"
    width: 117px;
    text-align: center;
\">Go save</div>";

}

echo '</div>';


        if($Informed==1){echo "<br><br><b>Informed about activated image</b>";}
        //echo "<br>Inform: $Inform<br>";
        //echo "<br>Activate: $Activate<br>";

        if($emailStatus==true){
            echo "<br><br>E-Mail Status: <strong>$emailStatusText</strong>";
        }

        echo "</div>";

        echo "</div>";
        echo "</li>";


    }

    echo "</ul>";

    echo "<div id='cgGallerySubmit'>";
    //echo "<select name='chooseAction1' id='chooseAction1'>";

    //echo "<option value='1' >Change/Save Data &nbsp;</option>";

    /*
    if($selectSQL){
    echo "<option value='4'>Zip selected</option>";
    }*/
/*
    if($checkInformed){
        echo "<option value='4'>Reset informed/Save Data &nbsp;</option>";
    }*/

    // echo "</select>";

    echo "<input type='hidden' name='chooseAction1' value='1'/>";

/*    $galleryIds = $wpdb->get_results("SELECT id FROM $tablenameOptions WHERE id >= 1");

    $selectGalleries = "";

    foreach ($galleryIds as $galleryId){
        $galleryId = $galleryId->id;
        $selectGalleries .= "<option value='$galleryId'>Gallery id $galleryId</option>\r\n";
    }

    $heredoc = <<<HEREDOC
	<span id="cgMoveSelect" class="cg_hide">
	<span style='font-size:16px;font-weight:bold;'>Selected to move, move to: </span>
	<select name='cgMoveToGallery'  >
        $selectGalleries
	</select></span>
HEREDOC;

    echo $heredoc;*/

    echo '&nbsp;&nbsp; <input type="submit" class="cg_backend_button_gallery_action" name="submit" value="Change/Save data" id="cg_gallery_backend_submit" >';

    echo "</div>";

    if($isAjaxCall){

        echo "<div id='cgStepsNavigationBottom' class='cg_steps_navigation' style='margin-top:2px;'>";
        for ($i = 0; $rows > $i; $i = $i + $step) {

            $anf = $i + 1;
            $end = $i + $step;

            if ($end > $rows) {
                $end = $rows;
            }

            if ($anf == $nr1 AND ($start+$step) > $rows AND $start==0) {
                continue;
                echo "<div data-cg-start='$i' class='cg_step cg_step_selected'><a href=\"?page=".cg_get_version()."/index.php&option_id=$GalleryID&step=$step&start=$i&edit_gallery=true\">$anf-$end</a></div>";
            }

            elseif ($anf == $nr1 AND ($start+$step) > $rows AND $anf==$end) {

                echo "<div data-cg-start='$i' class='cg_step cg_step_selected'><a href=\"?page=".cg_get_version()."/index.php&option_id=$GalleryID&step=$step&start=$i&edit_gallery=true\">$end</a></div>";
            }


            elseif ($anf == $nr1 AND ($start+$step) > $rows) {
                echo "<div data-cg-start='$i' class='cg_step cg_step_selected'><a href=\?page=".cg_get_version()."/index.php&option_id=$GalleryID&step=$step&start=$i&edit_gallery=true\">$anf-$end</a></div>";
            }

            elseif ($anf == $nr1) {
                echo "<div data-cg-start='$i' class='cg_step cg_step_selected'><a href=\"?page=".cg_get_version()."/index.php&option_id=$GalleryID&step=$step&start=$i&edit_gallery=true\">$anf-$end</a></div>";
            }

            elseif ($anf == $end) {
                echo "<div data-cg-start='$i' class='cg_step'><a href=\"?page=".cg_get_version()."/index.php&option_id=$GalleryID&step=$step&start=$i&edit_gallery=true\">$end</a></div>";
            }

            else {
                echo "<div data-cg-start='$i' class='cg_step'><a href=\"?page=".cg_get_version()."/index.php&option_id=$GalleryID&step=$step&start=$i&edit_gallery=true\">$anf-$end</a></div>";
            }
        }
        echo "</div>";

        echo "<br>";

    }
    echo "<br>";

}

echo '</form>';
echo '</div>';


?>