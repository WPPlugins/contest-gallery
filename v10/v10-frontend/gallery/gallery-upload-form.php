<?php

/*if(empty($options['pro']['BulkUploadType'])){
    $BulkUploadType = 2;
}else{
    $BulkUploadType = $options['pro']['BulkUploadType'];
}*/

$plugin_dir_path = plugin_dir_path(__FILE__);
$isNormalVersion = false;
$mainCGdivUploadFormAdditionalFiles  = '';
//$options['pro']['AdditionalFiles'] = false;
// so far not developed for bulk upload

// have to be done here as correction
// will be also done in init-gallery-getjson.js
if(!empty($options['pro']['AdditionalFiles'])){
    $options['general']['ActivateBulkUpload'] = 0;
}

if(!empty($options['pro']['AdditionalFiles']) && intval($options['general']['Version']>=17) && empty($options['general']['ActivateBulkUpload'])){$mainCGdivUploadFormAdditionalFiles = 'mainCGdivUploadFormAdditionalFiles';}

$AdditionalFilesCount = (!empty($options['pro']['AdditionalFilesCount'])) ? $options['pro']['AdditionalFilesCount'] : 1;

if(!empty($options['general']['ActivateBulkUpload'])){
    $ActivateBulkUpload = 1;
}else{
    $ActivateBulkUpload = 0;
}
//if(is_dir ($plugin_dir_path.'/../../../../contest-gallery')){
if(cg_get_version()=='contest-gallery' && $ActivateBulkUpload==1){
    $isNormalVersion = true;
    $ActivateBulkUpload = 0;
    $options['general']['ActivateBulkUpload'] = 0;
    if($AdditionalFilesCount>2){// then must be manipulation
        $AdditionalFilesCount = 2;
    }
}

/*if($options['general']['ActivateBulkUpload']==1){
    $SingleBulkUploadConfiguration = "name='data[]' multiple";
}else{
    $SingleBulkUploadConfiguration = "name='data[]' ";
}*/

if(empty(($options['general']['BulkUploadQuantity']))){
    $BulkUploadQuantity = 1;
}else{
    $BulkUploadQuantity = $options['general']['BulkUploadQuantity'];
}

/*$maxUpload = 1;
if($ActivateBulkUpload==1 && $BulkUploadType == 1){
    $maxUpload = $BulkUploadQuantity;
} else if($ActivateBulkUpload==1 && $BulkUploadType == 2){
    $maxUpload = 1;
}*/

$maxUpload = 1;

$ActivateBulkUploadCgHide = '';
$cg_form_div_image_step_single_image_multiple = '';

$isGoogleRecaptchaAlreadyRendered = false;

$isDefinitelyBulkUpload = false;

if($ActivateBulkUpload==1 && $BulkUploadQuantity > 1){
    $isDefinitelyBulkUpload = true;
}

$cg_form_submit_bulk_upload = '';
$mainCGdivUploadFormBulk = '';
$ondragSingleUpload = '';

if($ActivateBulkUpload==1 && $maxUpload >= 1){
    $mainCGdivUploadFormBulk = 'mainCGdivUploadFormBulk';
    $cg_form_submit_bulk_upload = 'cg_form_submit_bulk_upload';
    $ActivateBulkUploadCgHide = 'cg_hide';
    $cg_form_div_image_step_single_image_multiple = 'cg_form_div_image_step_single_image_multiple cg_form_div_image_step_single_image_to_clone';
}else{
    $ondragSingleUpload = "ondragover='cgJsClass.gallery.upload.events.ondragover(event)' ondragleave='cgJsClass.gallery.upload.events.ondragleave(event)' ondrop='cgJsClass.gallery.upload.events.ondrop(event)'";
}

$UploadFormAppearance = 2;
/*if(empty($options['pro']['UploadFormAppearance'])){// was added since 15.1.0
    $UploadFormAppearance = 1;
}else{
    $UploadFormAppearance = $options['pro']['UploadFormAppearance'];
}*/

$jsonFile = $wp_upload_dir['basedir'].'/contest-gallery/gallery-id-'.$galeryID.'/json/'.$galeryID.'-form-upload.json';
$fp = fopen($jsonFile, 'r');
$jsonUploadForm = json_decode(fread($fp,filesize($jsonFile)),true);
fclose($fp);

// will be only set in case of is only upload form
$BorderRadiusClassUploadForm = '';

if(!empty($isOnlyUploadForm)){
    $BorderRadiusClassUploadForm = $BorderRadiusClass;
}

echo "<div id='mainCGdivUploadForm$galeryIDuser' class='mainCGdivUploadForm $mainCGdivUploadFormBulk $mainCGdivUploadFormAdditionalFiles mainCGdivUploadFormAjax cg_hide $cgFeControlsStyle $BorderRadiusClassUploadForm' data-cg-gid='$galeryIDuser' data-cg-real-gid='$galeryID'>";

$jsonUploadFormSortedByFieldOrder = array();
/*echo "<pre>";
print_r($jsonUploadForm);
echo "</pre>";*/
foreach($jsonUploadForm as $fieldId => $field){

    $jsonUploadFormSortedByFieldOrder[$field['Field_Order']] = $field;
    $jsonUploadFormSortedByFieldOrder[$field['Field_Order']]['id'] = $fieldId;

}
ksort($jsonUploadFormSortedByFieldOrder);
/*echo "<pre>";
print_r($jsonUploadFormSortedByFieldOrder);
echo "</pre>";*/


echo "<div id='cgCloseUploadForm$galeryIDuser' class='cg-close-upload-form $cgFeControlsStyle' data-cg-gid='$galeryIDuser' data-cg-tooltip='$language_Close'>";
    echo "</div>";

echo "<div id='cgMinimizeUploadForm$galeryIDuser' class='cg-minimize-upload-form cg_hide $cgFeControlsStyle' data-cg-gid='$galeryIDuser' data-cg-tooltip='$language_MinimizeUploadForm'>";
    echo "</div>";

echo "<div id='cgRefreshUploadForm$galeryIDuser' class='cg-refresh-upload-form cg_hide $cgFeControlsStyle' data-cg-gid='$galeryIDuser' data-cg-tooltip='$language_FurtherUpload'>";
echo "</div>";

echo "<div id='mainCGdivUploadFormLdsDualRing$galeryIDuser' class='mainCGdivUploadFormLdsDualRing cg-lds-dual-ring-div-gallery-hide $cgFeControlsStyle cg_hide'><div class='cg-lds-dual-ring-gallery-hide $cgFeControlsStyle'></div></div>";

echo "<div id='mainCGdivUploadProgress$galeryIDuser' class='cg_hide cg-div-upload-progress $cgFeControlsStyle'></div>";

echo "<div id='mainCGdivUploadFormResult$galeryIDuser' class='mainCGdivUploadFormResult cg_hide' data-cg-gid='$galeryIDuser'>";

echo "<div id='cgGalleryUploadConfirmationText$galeryIDuser' class='cgGalleryUploadConfirmationText' data-cg-gid='$galeryIDuser'>";

if(!empty($isOnlyUploadForm)){
    $inputOptionsSQL = $wpdb->get_row( "SELECT * FROM $contest_gal1ery_options_input WHERE GalleryID='$galeryID'");

    //$Confirmation_Text = $inputOptionsSQL->Confirmation_Text;
   // $Confirmation_Text = html_entity_decode(stripslashes(nl2br($Confirmation_Text)));

    // important! without_nl2br here!
    echo contest_gal1ery_convert_for_html_output_without_nl2br( $inputOptionsSQL->Confirmation_Text);
}else{
    // important! without_nl2br here!
    echo contest_gal1ery_convert_for_html_output_without_nl2br($options['pro']['GalleryUploadConfirmationText']);
}

echo "</div>";
echo "</div>";

echo "<div id='mainCGdivUploadFormResultFailed$galeryIDuser' class='mainCGdivUploadFormResultFailed cg_hide' data-cg-gid='$galeryIDuser'>";

echo "</div>";

echo "<div id='mainCGdivUploadFormContainer$galeryIDuser' class='mainCGdivUploadFormContainer $cgFeControlsStyle' data-cg-gid='$galeryIDuser'>";

if((time()>=$ContestEndTime && $ContestEnd==1) OR $ContestEnd==2){
    echo "<div class='cg_photo_contest_is_over'>";
    echo "<p>$language_ThePhotoContestIsOver</p>";
    echo "</div>";
} else if(time() < $ContestStartTime && $ContestStart==1){
    echo "<div class='cg_photo_contest_has_not_started_yet'>";
    echo "<p>$language_ThePhotoContestHasNotStartedYet</p>";
    echo "</div>";
}else{
    $cgShowGoogleSignInAnyCase = true;

    if($options['pro']['RegUserUploadOnly']==1 && is_user_logged_in()==false){
        echo contest_gal1ery_convert_for_html_output($options['pro']['RegUserUploadOnlyText']);
    } else{

        if($options['pro']['RegUserUploadOnly']==2 && !isset($_COOKIE['contest-gal1ery-'.$galeryID.'-upload'])){
            cg_set_cookie($galeryID,'upload'); // since 19.1.4 will be set via PHP if not exists
        }

        if($isNormalVersion){
            echo "<div id='cgGalleryUploadNormalVersionBulkNote$galeryIDuser' class='cgGalleryUploadNormalVersionBulkNote' data-cg-gid='$galeryIDuser'>";
            echo "<span style='color:red;'><b>NOTE:</b></span> since plugin version 16.0.0 bulk upload is only available in PRO version";
            echo "</div>";
        }

        echo "<div id='cgGalleryUploadFormTextBefore$galeryIDuser' class='cgGalleryUploadFormTextBefore' data-cg-gid='$galeryIDuser'>";

        echo contest_gal1ery_convert_for_html_output($options['pro']['GalleryUploadTextBefore']);

        echo "</div>";

        echo "<form action='' method='post' class='cgGalleryUploadForm' id='cgGalleryUploadForm$galeryIDuser' data-cg-gid='$galeryIDuser' enctype='multipart/form-data' name='cgGalleryUpload' novalidate >";
        echo "<input type='hidden' name='galeryIDuser' value='$galeryIDuser'>";


        $isBulkUploadDivRendered = false;
        $isBulkUploadCaptchaDivRendered = false;
        $fieldSimpleRecaptcha = [];
        $fieldGoogleRecaptcha = [];
        $imageFieldFieldTitle = '';

        for($i = 0; $i < $maxUpload; $i++){

            // just to get $imageFieldFieldTitle
            foreach($jsonUploadFormSortedByFieldOrder as $fieldOrder => $field){
                if ($field['Field_Type'] == 'image-f'){
                    $Field_Content = $field['Field_Content'];
                    $imageFieldFieldTitle = $Field_Content['titel'];
                    break;
                }
            }

            // for unique ids when multiple shortcodes are inserted on same page
            $uniqueIdAddition = substr(md5(uniqid(rand().$galeryIDuser, true)),0,5).$i;

            if($ActivateBulkUpload==1 && $maxUpload >= 1 && !$isBulkUploadDivRendered){
                $uniqueIdAdditionBulk = substr(md5(uniqid(rand().$galeryIDuser, true)),0,5).$i;
                echo "<div class='cg_form_div_image_step cg_form_div_image_step_upload_bulk' data-cg-gid='$galeryIDuser'  data-cg-additional-files-count='".$AdditionalFilesCount."' >";
                    echo "<div class='cg_form_div_image_container'>";
                        echo "<div class='cg_form_div cg_form_div_image_upload cg_form_div_image_upload_bulk'
                            ondragover='cgJsClass.gallery.upload.events.ondragover(event)' ondragleave='cgJsClass.gallery.upload.events.ondragleave(event)' ondrop='cgJsClass.gallery.upload.events.ondrop(event)'
                        >";
                        echo "<p class='cg_input_error cg_hide cg_input_error cg_hide_image_upload'></p>";// Fehlermeldung erscheint hier
                        echo "<label class='cg_input_image_upload_label' for='cg_input_image_upload_id_in_gallery$galeryIDuser$uniqueIdAdditionBulk' data-cg-gid='$galeryIDuser' >$imageFieldFieldTitle</label>";
                echo "<input type='file' class='cg_input_image_upload_id_in_gallery_upload_bulk cg_input_image_upload_input' data-cg-gid='$galeryIDuser' id='cg_input_image_upload_id_in_gallery$galeryIDuser$uniqueIdAdditionBulk' name='data[]' multiple />";// Content Feld
                        echo "<div class='cg_form_div_image_upload_preview cg_hide' data-cg-gid='$galeryIDuser' ></div>";
                        echo "</div>";
                    echo "</div>";
                echo "</div>";
                $isBulkUploadDivRendered = true;
            }

            echo "<div class='cg_form_div_image_step cg_form_div_image_step_single_image $cg_form_div_image_step_single_image_multiple $ActivateBulkUploadCgHide'  data-cg-index='$i'  data-cg-gid='$galeryIDuser'  data-cg-additional-files-count='".$AdditionalFilesCount."' >";

                echo "<div class='cg_form_div_image_container' data-cg-index='$i'>";


            /*                echo "<pre>";
                            var_dump('$jsonUploadFormSortedByFieldOrder');
                            print_r($jsonUploadFormSortedByFieldOrder);
                        echo "</pre>";*/

                foreach($jsonUploadFormSortedByFieldOrder as $fieldOrder => $field){

                    if ($field['Field_Type'] == 'image-f'){

                        $Field_Order = $field['Field_Order'];
                        $Field_Content = $field['Field_Content'];

                $cgFormDivAlternativeFileUpload = '';
                if(!empty($Field_Content['alternative-file-type']) && $Field_Content['alternative-file-type']!='img'){
                    $cgFormDivAlternativeFileUpload = 'cg_form_div_alternative_file_upload';
                }

                 echo "<div class='cg_form_div cg_form_div_image_upload $cgFormDivAlternativeFileUpload' 
                            $ondragSingleUpload 
                        data-cg-gid='$galeryIDuser'>";
                        if(!empty($options['pro']['AdditionalFiles'])){
                            echo "<input type='file' name='data[$Field_Order][]' class='cg_input_image_upload_id_in_gallery cg_input_image_upload_input' data-cg-gid='$galeryIDuser' id='cg_input_image_upload_id_in_gallery$galeryIDuser$uniqueIdAddition' name='data[]' multiple />";// Content Feld
                            echo "<label class='cg_input_image_upload_label' data-cg-gid='$galeryIDuser'  for='cg_input_image_upload_id_in_gallery$galeryIDuser$uniqueIdAddition'>".$imageFieldFieldTitle."</label>";
                            echo "<p class='cg_input_error cg_hide cg_hide_image_upload'></p>";// Fehlermeldung erscheint hier
                            echo "<div class='cg_form_div_additional_file_container cg_form_div_additional_file_container_to_clone cg_hide' data-cg-additional-files-order='1'>";
                            echo "<div class='cg_form_div_image_drag cg_hide' data-cg-gid='$galeryIDuser'></div>";
                            echo "<div class='cg_form_div_image_position cg_hide' data-cg-gid='$galeryIDuser'>1</div>";
                        }
                        echo "<div class='cg_form_div_image_remove cg_hide' data-cg-gid='$galeryIDuser' >";

                        echo "</div>";

                        echo "<p class='cg_input_error cg_hide cg_hide_image_upload'></p>";// Fehlermeldung erscheint hier
                        if(empty($options['pro']['AdditionalFiles'])){
                            echo "<input type='file' name='data[$Field_Order][]' class='cg_input_image_upload_id_in_gallery cg_input_image_upload_input' data-cg-gid='$galeryIDuser' id='cg_input_image_upload_id_in_gallery$galeryIDuser$uniqueIdAddition' name='data[]' />";// Content Feld
                            echo "<label class='cg_input_image_upload_label' data-cg-gid='$galeryIDuser'  for='cg_input_image_upload_id_in_gallery$galeryIDuser$uniqueIdAddition'>".$imageFieldFieldTitle."</label>";
                        }
                        echo "<div class='cg_form_div_image_upload_preview cg_hide' data-cg-gid='$galeryIDuser' ></div>";
                        echo "</div>";

                if(!empty($Field_Content['alternative-file-type']) && $Field_Content['alternative-file-type']!='img' && empty($Field_Content['alternative-file-preview-hide'])){
                    // not used in the moment 04.05.2022
/*                    echo "<div class='cg_form_div cg_form_div_image_upload cg_form_div_image_alternative_file_preview_upload cg_hide'
                            $ondragSingleUpload
                        >";
                        echo "<p class='cg_input_error cg_hide cg_hide_image_upload'></p>";// Fehlermeldung erscheint hier
                        echo "<label class='cg_input_image_upload_label' for='cg_input_image_upload_id_in_gallery$galeryIDuser$uniqueIdAddition'>".$Field_Content['alternative-file-title']."</label>";
                        echo "<input type='file' name='data[$Field_Order][]' class='cg_input_image_upload_id_in_gallery cg_input_image_upload_input' data-cg-gid='$galeryIDuser' id='cg_input_image_upload_id_in_gallery$galeryIDuser$uniqueIdAddition' name='data[]' />";// Content Feld
                        echo "<div class='cg_form_div_image_upload_preview cg_hide'></div>";
                    echo "</div>";*/
                }

                        break;

                    }

                }

            if(!empty($options['pro']['AdditionalFiles'])){
                    echo "<div class='cg_form_div_additional_file_container cg_form_div_additional_file_container_add cg_hide'>";
                    $uniqueIdAdditionAdditionalFiles = substr(md5(uniqid(rand().$galeryIDuser."1", true)),0,5).$i;
                    echo "<input type='file' name='data[$Field_Order][]' class='cg_input_image_upload_id_in_gallery cg_input_image_upload_input cg_input_image_upload_input_additional_files cg_input_image_upload_input_additional_files_multiple' data-cg-gid='$galeryIDuser' id='cg_input_image_upload_id_in_gallery$galeryIDuser$uniqueIdAdditionAdditionalFiles' name='data[]' multiple/>";// Content Feld
                    echo "<input type='file' name='data[$Field_Order][]' class='cg_input_image_upload_id_in_gallery cg_input_image_upload_input cg_input_image_upload_input_additional_files cg_input_image_upload_input_additional_files_single' data-cg-gid='$galeryIDuser' name='data[]' />";// Content Feld
                    echo "<label class='cg_input_image_upload_label' data-cg-gid='$galeryIDuser'  for='cg_input_image_upload_id_in_gallery$galeryIDuser$uniqueIdAdditionAdditionalFiles'>".$imageFieldFieldTitle."</label>";
                    echo "</div>";
                echo "</div>";
            }

            echo "</div>";

            $cg_hidden_element = 'cg_hidden_element';

            if($UploadFormAppearance==1){
                $cg_hidden_element = '';
            }

                echo "<div class='cg_form_div_inputs_container $cg_hidden_element'  data-cg-index='$i'>";

                    foreach($jsonUploadFormSortedByFieldOrder as $fieldOrder => $field){

                    if ($field['Field_Type']=='fbt-f' && $field['Active'] == '1'){

                        $fieldId = $field['id'];
                        $Field_Order = $field['Field_Order'];
                        $Field_Content = $field['Field_Content'];
                        $checkIfNeed = $Field_Content['mandatory'];

                        $necessary = ($Field_Content['mandatory']=='on') ? '*' : '' ;
                        $checkIfNeed = ($Field_Content['mandatory']=='on') ? 'on' : '' ;

                        $minLength = $Field_Content['min-char'];
                        $maxLength = $Field_Content['max-char'];

                        echo "<div class='cg_form_div'>";
                        echo "<label for='cg_upload_form_field_in_gallery$fieldId$uniqueIdAddition'>".sanitize_text_field(contest_gal1ery_convert_for_html_output_without_nl2br($Field_Content['titel']))." $necessary</label>";
                        echo "<input type='hidden' name='form_input[$Field_Order][]' value='fbt'><input type='hidden' name='form_input[$Field_Order][]' value='$fieldId'>";// Formart und FormfeldID hidden
                        echo "<input type='hidden' name='form_input[$Field_Order][]'  value='$Field_Order'>";// Fieldorder will be provided
                        echo "<input type='text' placeholder='".contest_gal1ery_convert_for_html_output_without_nl2br($Field_Content['content'])."'  maxlength='$maxLength' class='cg_input_text_class cg_upload_form_field_in_gallery' data-cg-gid='$galeryIDuser' id='cg_upload_form_field_in_gallery$fieldId$uniqueIdAddition' value='' name='form_input[$Field_Order][]'>";// Content Feld, l�nge wird �berpr�ft
                        echo "<input type='hidden' class='minsize' value='$minLength'>"; // Pr�fen minimale Anzahl zeichen
                        echo "<input type='hidden' class='maxsize' value='$maxLength'>"; // Pr�fen maximale Anzahl zeichen
                        echo "<input type='hidden' class='cg_form_required' value='$checkIfNeed'>";// Pr�fen ob Pflichteingabe
                        echo "<p class='cg_input_error cg_hide'></p>";// Fehlermeldung erscheint hier
                        echo "</div>";
                    }

                    if ($field['Field_Type']=='text-f' && $field['Active'] == '1'){

                        $fieldId = $field['id'];
                        $Field_Order = $field['Field_Order'];
                        $Field_Content = $field['Field_Content'];
                        $checkIfNeed = $Field_Content['mandatory'];

                        $necessary = ($Field_Content['mandatory']=='on') ? '*' : '' ;
                        $checkIfNeed = ($Field_Content['mandatory']=='on') ? 'on' : '' ;

                        $minLength = $Field_Content['min-char'];
                        $maxLength = $Field_Content['max-char'];

                        echo "<div class='cg_form_div'>";
                        echo "<label for='cg_upload_form_field_in_gallery$fieldId$uniqueIdAddition'>".sanitize_text_field(contest_gal1ery_convert_for_html_output_without_nl2br($Field_Content['titel']))." $necessary</label>";
                        echo "<input type='hidden' name='form_input[$Field_Order][]' value='nf'><input type='hidden' name='form_input[$Field_Order][]' value='$fieldId'>";// Formart und FormfeldID hidden
                        echo "<input type='hidden' name='form_input[$Field_Order][]'  value='$Field_Order'>";// Fieldorder will be provided
                        echo "<input type='text' placeholder='".contest_gal1ery_convert_for_html_output_without_nl2br($Field_Content['content'])."'  maxlength='$maxLength' class='cg_input_text_class cg_upload_form_field_in_gallery' data-cg-gid='$galeryIDuser' id='cg_upload_form_field_in_gallery$fieldId$uniqueIdAddition' value='' name='form_input[$Field_Order][]'>";// Content Feld, l�nge wird �berpr�ft
                        echo "<input type='hidden' class='minsize' value='$minLength'>"; // Pr�fen minimale Anzahl zeichen
                        echo "<input type='hidden' class='maxsize' value='$maxLength'>"; // Pr�fen maximale Anzahl zeichen
                        echo "<input type='hidden' class='cg_form_required' value='$checkIfNeed' >";// Pr�fen ob Pflichteingabe
                        echo "<p class='cg_input_error cg_hide'></p>";// Fehlermeldung erscheint hier
                        echo "</div>";
                    }

                    if ($field['Field_Type']=='date-f' && $field['Active'] == '1'){

                        $fieldId = $field['id'];
                        $Field_Order = $field['Field_Order'];
                        $Field_Content = $field['Field_Content'];
                        $format = $field['Field_Content']['format'];
                        $checkIfNeed = $Field_Content['mandatory'];

                        $necessary = ($Field_Content['mandatory']=='on') ? '*' : '' ;
                        $checkIfNeed = ($Field_Content['mandatory']=='on') ? 'on' : '' ;

                        echo "<div class='cg_form_div'>";
                        echo "<label for='cg_upload_form_field_in_gallery$fieldId$uniqueIdAddition'>".sanitize_text_field(contest_gal1ery_convert_for_html_output_without_nl2br($Field_Content['titel']))." $necessary</label>";
                        echo "<input type='hidden' name='form_input[$Field_Order][]' value='dt'><input type='hidden' name='form_input[$Field_Order][]' value='$fieldId'>";// Formart und FormfeldID hidden
                        echo "<input type='hidden' name='form_input[$Field_Order][]'  value='$Field_Order'>";// Fieldorder will be provided
                        echo "<input type='text' autocomplete='off' class='cg_upload_form_field_in_gallery cg_input_date_class' data-cg-gid='$galeryIDuser' id='cg_upload_form_field_in_gallery$fieldId$uniqueIdAddition' value='' name='form_input[$Field_Order][]'>";// Content Feld, l�nge wird �berpr�ft
                        echo "<input type='hidden' class='cg_date_format' value='$format'>";// Fieldorder will be provided
                        echo "<input type='hidden' class='cg_form_required' value='$checkIfNeed' >";// Pr�fen ob Pflichteingabe
                        echo "<p class='cg_input_error cg_hide'></p>";// Fehlermeldung erscheint hier
                        echo "</div>";
                    }

                    if ($field['Field_Type']=='url-f' && $field['Active'] == '1'){

                        $fieldId = $field['id'];
                        $Field_Order = $field['Field_Order'];
                        $Field_Content = $field['Field_Content'];
                        $checkIfNeed = $Field_Content['mandatory'];

                        $necessary = ($Field_Content['mandatory']=='on') ? '*' : '' ;
                        $checkIfNeed = ($Field_Content['mandatory']=='on') ? 'on' : '' ;


                        echo "<div class='cg_form_div'>";
                        echo "<label for='cg_upload_form_field_in_gallery$fieldId$uniqueIdAddition'>".sanitize_text_field(contest_gal1ery_convert_for_html_output_without_nl2br($Field_Content['titel']))." $necessary</label>";
                        echo "<input type='hidden' name='form_input[$Field_Order][]' value='url'><input type='hidden' name='form_input[$Field_Order][]' value='$fieldId'>";// Formart und FormfeldID hidden
                        echo "<input type='hidden' name='form_input[$Field_Order][]'  value='$Field_Order'>";// Fieldorder will be provided
                        echo "<input type='text' placeholder='".contest_gal1ery_convert_for_html_output_without_nl2br($Field_Content['content'])."' class='cg_input_url_class cg_upload_form_field_in_gallery' data-cg-gid='$galeryIDuser'  id='cg_upload_form_field_in_gallery$fieldId$uniqueIdAddition' value='' name='form_input[$Field_Order][]'>";// Content Feld, l�nge wird �berpr�ft
                        echo "<input type='hidden' class='cg_form_required' value='$checkIfNeed'>";// Pr�fen ob Pflichteingabe
                        echo "<p class='cg_input_error cg_hide'></p>";// Fehlermeldung erscheint hier
                        echo "</div>";

                    }

                    if ($field['Field_Type']=='email-f' && $field['Active'] == '1'){

                        if(is_user_logged_in()==false){
                            $fieldId = $field['id'];
                            $Field_Order = $field['Field_Order'];
                            $Field_Content = $field['Field_Content'];
                            $checkIfNeed = $Field_Content['mandatory'];

                            $necessary = ($Field_Content['mandatory']=='on') ? '*' : '' ;
                            $checkIfNeed = ($Field_Content['mandatory']=='on') ? 'on' : '' ;

                            echo "<div class='cg_form_div'>";
                            echo "<label for='cg_upload_form_field_in_gallery$fieldId$uniqueIdAddition'>".sanitize_text_field(contest_gal1ery_convert_for_html_output_without_nl2br($Field_Content['titel']))." $necessary</label>";
                            echo "<input type='hidden' name='form_input[$Field_Order][]'  value='ef'><input type='hidden' name='form_input[$Field_Order][]' value='$fieldId'>";//Formart und FormfeldID hidden
                            echo "<input type='hidden' name='form_input[$Field_Order][]'  value='$Field_Order'>";// Fieldorder will be provided
                            echo "<input type='text' placeholder='".contest_gal1ery_convert_for_html_output_without_nl2br($Field_Content['content'])."' value='' class='cg_input_email_class cg_upload_form_field_in_gallery' data-cg-gid='$galeryIDuser'  id='cg_upload_form_field_in_gallery$fieldId$uniqueIdAddition' name='form_input[$Field_Order][]'>";// Content Feld, l�nge wird �berpr�ft
                            echo "<input type='hidden' class='cg_form_required' value='$checkIfNeed'>";// Pr�fen ob Pflichteingabe
                            echo "<p class='cg_input_error cg_hide'></p>";// Fehlermeldung erscheint hier
                            echo "</div>";
                        }

                    }

                    if ($field['Field_Type']=='fbd-f' && $field['Active'] == '1'){
                        $fieldId = $field['id'];
                        $Field_Order = $field['Field_Order'];
                        $Field_Content = $field['Field_Content'];
                        $checkIfNeed = $Field_Content['mandatory'];

                        $necessary = ($Field_Content['mandatory']=='on') ? '*' : '' ;
                        $checkIfNeed = ($Field_Content['mandatory']=='on') ? 'on' : '' ;

                        echo "<div class='cg_form_div'>";
                        echo "<label for='cg_upload_form_field_in_gallery$fieldId$uniqueIdAddition'>".sanitize_text_field(contest_gal1ery_convert_for_html_output_without_nl2br($Field_Content['titel']))." $necessary</label>";
                        echo "<input type='hidden' name='form_input[$Field_Order][]'  value='fbd'><input type='hidden' name='form_input[$Field_Order][]' value='$fieldId'>";// Formart und FormfeldID hidden
                        echo "<input type='hidden' name='form_input[$Field_Order][]'  value='$Field_Order'>";// Fieldorder will be provided
                        echo "<textarea maxlength='".$Field_Content['max-char']."' class='cg_textarea_class cg_upload_form_field_in_gallery' data-cg-gid='$galeryIDuser' id='cg_upload_form_field_in_gallery$fieldId$uniqueIdAddition' placeholder='".contest_gal1ery_convert_for_html_output_without_nl2br($Field_Content['content'])."' name='form_input[$Field_Order][]'  rows='10' ></textarea>";// Content Feld, l�nge wird �berpr�ft
                        echo "<input type='hidden' class='minsize' value='".$Field_Content['min-char']."'>"; // Pr�fen minimale Anzahl zeichen
                        echo "<input type='hidden' class='maxsize' value='".$Field_Content['max-char']."'>"; // Pr�fen maximale Anzahl zeichen
                        echo "<input type='hidden' class='cg_form_required' value='$checkIfNeed'>";// Pr�fen ob Pflichteingabe
                        echo "<p class='cg_input_error cg_hide'></p>";// Fehlermeldung erscheint hier
                        echo "</div>";

                    }

                    if ($field['Field_Type']=='comment-f' && $field['Active'] == '1'){
                        $fieldId = $field['id'];
                        $Field_Order = $field['Field_Order'];
                        $Field_Content = $field['Field_Content'];
                        $checkIfNeed = $Field_Content['mandatory'];

                        $necessary = ($Field_Content['mandatory']=='on') ? '*' : '' ;
                        $checkIfNeed = ($Field_Content['mandatory']=='on') ? 'on' : '' ;

                        echo "<div class='cg_form_div'>";
                        echo "<label for='cg_upload_form_field_in_gallery$fieldId$uniqueIdAddition'>".sanitize_text_field(contest_gal1ery_convert_for_html_output_without_nl2br($Field_Content['titel']))." $necessary</label>";
                        echo "<input type='hidden' name='form_input[$Field_Order][]'  value='kf'><input type='hidden' name='form_input[$Field_Order][]' value='$fieldId'>";// Formart und FormfeldID hidden
                        echo "<input type='hidden' name='form_input[$Field_Order][]'  value='$Field_Order'>";// Fieldorder will be provided
                        echo "<textarea maxlength='".$Field_Content['max-char']."' class='cg_textarea_class cg_upload_form_field_in_gallery' data-cg-gid='$galeryIDuser' id='cg_upload_form_field_in_gallery$fieldId$uniqueIdAddition' placeholder='".contest_gal1ery_convert_for_html_output_without_nl2br($Field_Content['content'])."' name='form_input[$Field_Order][]'  rows='10' ></textarea>";// Content Feld, l�nge wird �berpr�ft
                        echo "<input type='hidden' class='minsize' value='".$Field_Content['min-char']."'>"; // Pr�fen minimale Anzahl zeichen
                        echo "<input type='hidden' class='maxsize' value='".$Field_Content['max-char']."'>"; // Pr�fen maximale Anzahl zeichen
                        echo "<input type='hidden' class='cg_form_required' value='$checkIfNeed'>";// Pr�fen ob Pflichteingabe
                        echo "<p class='cg_input_error cg_hide'></p>";// Fehlermeldung erscheint hier
                        echo "</div>";
                    }

                    if ($field['Field_Type']=='check-f' && $field['Active'] == '1'){

                        $fieldId = $field['id'];
                        $Field_Order = $field['Field_Order'];
                        $Field_Content = $field['Field_Content'];
                        $Field_Version = (!empty($field['Version'])) ? $field['Version'] : '';
                        $checkIfNeed = $Field_Content['mandatory'];

                        $necessary = ($Field_Content['mandatory']=='on') ? '*' : '' ;
                        $checkIfNeed = ($Field_Content['mandatory']=='on') ? 'on' : '' ;
                     //   $checkIfNeed = $Field_Content['mandatory'];

                   //     $checkIfNeed = ($Field_Content['mandatory']=='on') ? 'on' : '' ;

                        if(empty($Field_Version)){// then must be old form and always required
                            $necessary = '*';
                            $checkIfNeed = 'on';
                        }

                        echo "<div class='cg_form_div'>";
                        echo "<label for='cg_upload_form_field_in_gallery$fieldId$uniqueIdAddition'>".sanitize_text_field(contest_gal1ery_convert_for_html_output_without_nl2br($Field_Content['titel']))." $necessary</label>";
                        echo "<input type='hidden' name='form_input[$Field_Order][]'  value='cb'><input type='hidden' name='form_input[$Field_Order][]' value='$fieldId'>";// Formart und FormfeldID hidden
                        echo "<input type='hidden' name='form_input[$Field_Order][]'  value='$Field_Order'>";// Fieldorder will be provided
                        echo "<div class='cg-check-agreement-container'>";
                        echo "<div class='cg-check-agreement-checkbox'>";
                        echo "<input type='checkbox' class='cg_check_agreement_class cg_upload_form_field_in_gallery' data-cg-gid='$galeryIDuser' id='cg_upload_form_field_in_gallery$fieldId$uniqueIdAddition' name='form_input[$Field_Order][]' value='checked' >";
                        echo "<input type='hidden' class='cg_form_required' value='$checkIfNeed'>";// Pr�fen ob Pflichteingabe
                        echo "</div>";
                        echo "<div class='cg-check-agreement-html'>".contest_gal1ery_convert_for_html_output($Field_Content['content']);
                        echo "</div>";
                        echo "</div>";
                        echo "<p class='cg_input_error cg_hide'></p>";// Fehlermeldung erscheint hier
                        echo "</div>";

                    }

                    if ($field['Field_Type']=='select-f' && $field['Active'] == '1'){
                        $fieldId = $field['id'];
                        $Field_Order = $field['Field_Order'];
                        $Field_Content = $field['Field_Content'];
                        $checkIfNeed = $Field_Content['mandatory'];

                        $necessary = ($Field_Content['mandatory']=='on') ? '*' : '' ;
                        $checkIfNeed = ($Field_Content['mandatory']=='on') ? 'on' : '' ;

                        echo "<div class='cg_form_div'>";
                        echo "<label for='cg_upload_form_field_in_gallery$fieldId$uniqueIdAddition'>".sanitize_text_field(contest_gal1ery_convert_for_html_output_without_nl2br($Field_Content['titel']))." $necessary</label>";
                        echo "<input type='hidden' name='form_input[$Field_Order][]'  value='se'><input type='hidden' name='form_input[$Field_Order][]' value='$fieldId'>";// Formart und FormfeldID hidden
                        echo "<input type='hidden' name='form_input[$Field_Order][]'  value='$Field_Order'>";// Fieldorder will be provided

                        $textAr = explode("\n", $Field_Content['content']);

                        echo "<select name='form_input[$Field_Order][]' class='cg_input_select_class cg_upload_form_field_in_gallery'  id='cg_upload_form_field_in_gallery$fieldId$uniqueIdAddition' data-cg-gid='$galeryIDuser' >";

                        echo "<option value='0'>$language_pleaseSelect</option>";

                        foreach($textAr as $key => $value){

                            $value = sanitize_text_field(contest_gal1ery_convert_for_html_output_without_nl2br($value));
                            echo "<option value='$value'>$value</option>";

                        }

                        echo "</select>";

                        echo "<input type='hidden' class='cg_form_required' value='$checkIfNeed'>";// Pr�fen ob Pflichteingabe
                        echo "<p class='cg_input_error cg_hide'></p>";// Fehlermeldung erscheint hier
                        echo "</div>";

                    }

                    if ($field['Field_Type']=='selectc-f' && $field['Active'] == '1'){
                        $fieldId = $field['id'];
                        $Field_Order = $field['Field_Order'];
                        $Field_Content = $field['Field_Content'];
                        $checkIfNeed = $Field_Content['mandatory'];

                        $necessary = ($Field_Content['mandatory']=='on') ? '*' : '' ;
                        $checkIfNeed = ($Field_Content['mandatory']=='on') ? 'on' : '' ;

                        echo "<div class='cg_form_div'>";
                        echo "<label for='cg_upload_form_field_in_gallery$fieldId$uniqueIdAddition'>".sanitize_text_field(contest_gal1ery_convert_for_html_output_without_nl2br($Field_Content['titel']))." $necessary</label>";
                        echo "<input type='hidden' name='form_input[$Field_Order][]'  value='sec'><input type='hidden' name='form_input[$Field_Order][]' value='$fieldId'>";// Formart und FormfeldID hidden
                        echo "<input type='hidden' name='form_input[$Field_Order][]'  value='$Field_Order'>";// Fieldorder will be provided


                        echo "<select name='form_input[$Field_Order][]' class='cg_input_select_class cg_upload_form_field_in_gallery' id='cg_upload_form_field_in_gallery$fieldId$uniqueIdAddition' data-cg-gid='$galeryIDuser' >";

                        echo "<option value='0'>$language_pleaseSelect</option>";

                        foreach($jsonCategories as $categoryKey => $category){

                            echo "<option value='".$categoryKey."' >".sanitize_text_field($category['Name'])."</option>";

                        }

                        echo "</select>";

                        echo "<input type='hidden' class='cg_form_required' value='$checkIfNeed'>";// Pr�fen ob Pflichteingabe
                        echo "<p class='cg_input_error cg_hide'></p>";// Fehlermeldung erscheint hier
                        echo "</div>";

                    }

                    if ($field['Field_Type']=='html-f' && $field['Active'] == '1'){
                        $Field_Order = $field['Field_Order'];
                        $Field_Content = $field['Field_Content'];

                        echo "<div class='cg_form_div cg_html_field_class'>";
                        echo contest_gal1ery_convert_for_html_output($Field_Content['content']);
                        echo "</div>";

                    }

                    if ($field['Field_Type']=='caRo-f' && $field['Active'] == '1'){

                        $fieldSimpleRecaptcha = $field;

                        if(!$isDefinitelyBulkUpload){
                            include ('gallery-upload-form-simple-recaptcha.php');
                        }

                    }

                    if ($field['Field_Type']=='caRoRe-f' && $field['Active'] == '1'){

                        $fieldGoogleRecaptcha = $field;

                        if(!$isDefinitelyBulkUpload && !$isGoogleRecaptchaAlreadyRendered){
                            include ('gallery-upload-form-google-recaptcha.php');
                            $isGoogleRecaptchaAlreadyRendered = true;
                        }

                    }

                }

                echo "</div>";


            echo "</div>";

            if($ActivateBulkUpload==1 && $BulkUploadQuantity > 1 && $i != $maxUpload - 1){
                echo "<hr class='cg_form_div_multiple_hr $ActivateBulkUploadCgHide'>";
            }

            if($isDefinitelyBulkUpload && !$isBulkUploadCaptchaDivRendered){
                if(!empty($fieldSimpleRecaptcha) || !empty($fieldGoogleRecaptcha)){
                    $uniqueIdAdditionBulk = substr(md5(uniqid(rand().$galeryIDuser, true)),0,5).$i;
                    echo "<div class='cg_form_div_image_step cg_form_div_image_step_upload_bulk_captcha cg_hide'  data-cg-gid='$galeryIDuser'>";

                        if(!empty($fieldSimpleRecaptcha)){
                            include ('gallery-upload-form-simple-recaptcha.php');
                        }

                        if(!empty($fieldGoogleRecaptcha)){
                            include ('gallery-upload-form-google-recaptcha.php');
                        }

                    echo "</div>";
                    $isBulkUploadCaptchaDivRendered = true;
                }
            }

        }

        $cg_hide = 'cg_hide';

        if($UploadFormAppearance==1){
            $cg_hide = '';
        }

        echo "<div class='cg_form_div cg_form_upload_submit_div $cg_hide' >";
        if($ActivateBulkUpload==1 && $BulkUploadQuantity){
            echo "<hr class='cg_form_div_multiple_hr cg_hide'>";
        }
            echo "<input type='submit' name='cg_form_submit' class='cg_users_upload_submit $cg_form_submit_bulk_upload' data-cg-gid='$galeryIDuser' value='$language_sendUpload'>";
            echo "<p class='cg_input_error cg_hide'></p>";
        echo "</div>";

        echo "</form>";
        echo "<div id='cgGalleryUploadFormTextBefore$galeryIDuser' class='cgGalleryUploadFormTextBefore' data-cg-gid='$galeryIDuser'>";

        echo contest_gal1ery_convert_for_html_output($options['pro']['GalleryUploadTextAfter']);

        echo "</div>";

    }
}

echo "</div>";

echo "</div>";

?>