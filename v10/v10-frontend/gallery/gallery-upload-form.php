<?php

if($options['general']['ActivateBulkUpload']==1){
    $SingleBulkUploadConfiguration = "name='data[]' multiple";
}
else{
    $SingleBulkUploadConfiguration = "name='data[]' ";
}


$jsonFile = $wp_upload_dir['basedir'].'/contest-gallery/gallery-id-'.$galeryID.'/json/'.$galeryID.'-form-upload.json';
$fp = fopen($jsonFile, 'r');
$jsonUploadForm = json_decode(fread($fp,filesize($jsonFile)),true);
fclose($fp);

$jsonFile = $wp_upload_dir['basedir'].'/contest-gallery/gallery-id-'.$galeryID.'/json/'.$galeryID.'-categories.json';
$fp = fopen($jsonFile, 'r');
$jsonCategories = json_decode(fread($fp,filesize($jsonFile)),true);
fclose($fp);




    echo "<div id='mainCGdivUploadForm$galeryID' class='mainCGdivUploadForm cg_hide'>";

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

echo "<div id='cgCloseUploadForm$galeryID' class='cg-close-upload-form' data-cg-gid='$galeryID'>";
    echo "</div>";

echo "<div id='mainCGdivUploadFormLdsDualRing$galeryID' class='cg-lds-dual-ring-div-gallery-hide cg_hide'><div class='cg-lds-dual-ring-gallery-hide'></div></div>";


echo "<div id='mainCGdivUploadFormResult$galeryID' class='mainCGdivUploadFormResult cg_hide' data-cg-gid='$galeryID'>";
    echo "<div id='cgGalleryUploadConfirmationText$galeryID' class='cgGalleryUploadConfirmationText' data-cg-gid='$galeryID'>";

        echo contest_gal1ery_convert_for_html_output($options['pro']['GalleryUploadConfirmationText']);

    echo "</div>";
echo "</div>";

echo "<div id='mainCGdivUploadFormResultFailed$galeryID' class='mainCGdivUploadFormResultFailed cg_hide' data-cg-gid='$galeryID'>";

echo "</div>";


echo "<div id='mainCGdivUploadFormContainer$galeryID' class='mainCGdivUploadFormContainer' data-cg-gid='$galeryID'>";


if($options['pro']['RegUserUploadOnly']==1 && is_user_logged_in()==false){
    echo contest_gal1ery_convert_for_html_output($options['pro']['RegUserUploadOnlyText']);
}
else{

echo "<div id='cgGalleryUploadFormTextBefore$galeryID' class='cgGalleryUploadFormTextBefore' data-cg-gid='$galeryID'>";

echo contest_gal1ery_convert_for_html_output($options['pro']['GalleryUploadTextBefore']);

echo "</div>";

echo "<form action='' method='post' class='cgGalleryUploadForm' id='cgGalleryUploadForm$galeryID' data-cg-gid='$galeryID' enctype='multipart/form-data' name='cgGalleryUpload' novalidate >";


    foreach($jsonUploadFormSortedByFieldOrder as $fieldOrder => $field){

        if ($field['Field_Type'] == 'image-f'){

            $Field_Order = $field['Field_Order'];
            $Field_Content = $field['Field_Content'];

            echo "<div class='cg_form_div cg_form_div_image_upload' >";
                echo "<label for='cg_input_image_upload_id_in_gallery$galeryID'>".$Field_Content['titel']." *</label>";
                echo "<input type='file' class='cg_input_image_upload_id_in_gallery' data-cg-gid='$galeryID' id='cg_input_image_upload_id_in_gallery$galeryID' $SingleBulkUploadConfiguration />";// Content Feld
                echo "<p class='cg_input_error cg_hide cg_input_error cg_hide_image_upload'></p>";// Fehlermeldung erscheint hier
                echo "<div class='cg_form_div_image_upload_preview cg_hide'></div>";
            echo "</div>";

        }

        if ($field['Field_Type']=='text-f' && $field['Active'] == '1'){

            $fieldId = $field['id'];
            $Field_Order = $field['Field_Order'];
            $Field_Content = $field['Field_Content'];
            $checkIfNeed = $Field_Content['mandatory'];

            $necessary = ($Field_Content['mandatory']=='on') ? '*' : '' ;
            $checkIfNeed = ($Field_Content['mandatory']=='on') ? 'on' : '' ;

            echo "<div class='cg_form_div'>";
            echo "<label for='cg_upload_form_field$fieldId'>".$Field_Content['titel']." $necessary</label>";
            echo "<input type='hidden' name='form_input[]' value='nf'><input type='hidden' name='form_input[]' value='$fieldId'>";// Formart und FormfeldID hidden
            echo "<input type='hidden' name='form_input[]'  value='$Field_Order'>";// Feldreihenfolge wird mitgegeben
            echo "<input type='text' placeholder='".$Field_Content['content']."' class='cg_input_text_class cg_upload_form_field_in_gallery' data-cg-gid='$galeryID' id='cg_upload_form_field$fieldId' value='' name='form_input[]'>";// Content Feld, l�nge wird �berpr�ft
            echo "<input type='hidden' class='minsize' value='".$Field_Content['min-char']."'>"; // Pr�fen minimale Anzahl zeichen
            echo "<input type='hidden' class='maxsize' value='".$Field_Content['max-char']."'>"; // Pr�fen maximale Anzahl zeichen
            echo "<input type='hidden' class='cg_form_required' value='$checkIfNeed'>";// Pr�fen ob Pflichteingabe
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
            echo "<label for='cg_upload_form_field$fieldId'>".$Field_Content['titel']." $necessary</label>";
            echo "<input type='hidden' name='form_input[]' value='url'><input type='hidden' name='form_input[]' value='$fieldId'>";// Formart und FormfeldID hidden
            echo "<input type='hidden' name='form_input[]'  value='$Field_Order'>";// Feldreihenfolge wird mitgegeben
            echo "<input type='text' placeholder='".$Field_Content['content']."' class='cg_input_url_class cg_upload_form_field_in_gallery' data-cg-gid='$galeryID'  id='cg_upload_form_field$fieldId' value='' name='form_input[]'>";// Content Feld, l�nge wird �berpr�ft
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
                echo "<label for='cg_upload_form_field$fieldId'>".$Field_Content['titel']." $necessary</label>";
                echo "<input type='hidden' name='form_input[]'  value='ef'><input type='hidden' name='form_input[]' value='$fieldId'>";//Formart und FormfeldID hidden
                echo "<input type='hidden' name='form_input[]'  value='$Field_Order'>";// Feldreihenfolge wird mitgegeben
                echo "<input type='text' placeholder='".$Field_Content['content']."' value='' class='cg_input_email_class cg_upload_form_field_in_gallery' data-cg-gid='$galeryID'  id='cg_upload_form_field$fieldId' name='form_input[]'>";// Content Feld, l�nge wird �berpr�ft
                echo "<input type='hidden' class='cg_form_required' value='$checkIfNeed'>";// Pr�fen ob Pflichteingabe
                echo "<p class='cg_input_error cg_hide'></p>";// Fehlermeldung erscheint hier
                echo "</div>";

            }

        }

        if ($field['Field_Type']=='comment-f' && $field['Active'] == '1'){
            $fieldId = $field['id'];
            $Field_Order = $field['Field_Order'];
            $Field_Content = $field['Field_Content'];
            $checkIfNeed = $Field_Content['mandatory'];

            $necessary = ($Field_Content['mandatory']=='on') ? '*' : '' ;
            $checkIfNeed = ($Field_Content['mandatory']=='on') ? 'on' : '' ;

            echo "<div class='cg_form_div'>";
            echo "<label for='cg_upload_form_field$fieldId'>".$Field_Content['titel']." $necessary</label>";
            echo "<input type='hidden' name='form_input[]'  value='kf'><input type='hidden' name='form_input[]' value='$fieldId'>";// Formart und FormfeldID hidden
            echo "<input type='hidden' name='form_input[]'  value='$Field_Order'>";// Feldreihenfolge wird mitgegeben
            echo "<textarea maxlength='".$Field_Content['max-char']."' class='cg_textarea_class cg_upload_form_field_in_gallery' data-cg-gid='$galeryID' id='cg_upload_form_field$fieldId' placeholder='".$Field_Content['content']."' name='form_input[]'  rows='10' ></textarea>";// Content Feld, l�nge wird �berpr�ft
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
            $checkIfNeed = $Field_Content['mandatory'];

            $necessary = ($Field_Content['mandatory']=='on') ? '*' : '' ;
            $checkIfNeed = ($Field_Content['mandatory']=='on') ? 'on' : '' ;

            echo "<div class='cg_form_div'>";
            echo "<label for='cg_upload_form_field$fieldId'>".$Field_Content['titel']." $necessary</label>";
            echo "<input type='checkbox' class='cg_check_agreement_class cg_upload_form_field_in_gallery' data-cg-gid='$galeryID' id='cg_upload_form_field$fieldId'>&nbsp;".$Field_Content['content']."";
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
            echo "<label for='cg_upload_form_field$fieldId'>".$Field_Content['titel']." $necessary</label>";
            echo "<input type='hidden' name='form_input[]'  value='se'><input type='hidden' name='form_input[]' value='$fieldId'>";// Formart und FormfeldID hidden
            echo "<input type='hidden' name='form_input[]'  value='$Field_Order'>";// Feldreihenfolge wird mitgegeben

            $textAr = explode("\n", $Field_Content['content']);

            echo "<select name='form_input[]' class='cg_input_select_class cg_upload_form_field_in_gallery' data-cg-gid='$galeryID' >";

            echo "<option value='0'>$language_pleaseSelect</option>";

            foreach($textAr as $key => $value){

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
            echo "<label for='cg_upload_form_field$fieldId'>".$Field_Content['titel']." $necessary</label>";
            echo "<input type='hidden' name='form_input[]'  value='sec'><input type='hidden' name='form_input[]' value='$fieldId'>";// Formart und FormfeldID hidden
            echo "<input type='hidden' name='form_input[]'  value='$Field_Order'>";// Feldreihenfolge wird mitgegeben


            echo "<select name='form_input[]' class='cg_input_select_class cg_upload_form_field_in_gallery' data-cg-gid='$galeryID' >";

            echo "<option value='0'>$language_pleaseSelect</option>";

            foreach($jsonCategories as $categoryKey => $category){

                echo "<option value='".$categoryKey."' >".$category['Name']."</option>";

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
            echo $Field_Content['content'];
            echo "</div>";

        }

        if ($field['Field_Type']=='caRo-f' && $field['Active'] == '1'){

            $Field_Content = $field['Field_Content'];

            echo "<div class='cg_form_div cg_captcha_not_a_robot_field_in_gallery' data-cg-gid='$galeryID' >";
            echo "<label for='cg_$wp_create_nonce' >".$Field_Content['titel']."</label>";
            echo "<p class='cg_input_error cg_hide'></p>";
            echo "</div>";

        }

        if ($field['Field_Type']=='caRoRe-f' && $field['Active'] == '1'){


            echo "<div class='cg_form_div cg_recaptcha_not_a_robot_field' >";
                echo "<div class='cg_recaptcha_in_gallery_form' id='cgRecaptchaInGalleryForm$galeryID'>";

                echo "</div>";
                echo "<p class='cg_input_error cg_hide cg_recaptcha_not_valid_in_gallery_form_error' id='cgRecaptchaNotValidInGalleryFormError$galeryID'></p>";
            echo "</div>";


            ?>

            <script type="text/javascript">
                var ReCaKey = "<?php echo (!empty($field['ReCaKey'])) ? $field['ReCaKey'] : '1' ; ?>";
                var cgRecaptchaNotValidInGalleryFormError = "<?php echo 'cgRecaptchaNotValidInGalleryFormError'.$galeryID.''; ?>";
                var cgRecaptchaInGalleryForm = "<?php echo 'cgRecaptchaInGalleryForm'.$galeryID.''; ?>";

                var cgCaRoReCallbackInGallery = function() {
                    var element = document.getElementById(cgRecaptchaNotValidInGalleryFormError);
                    //element.parentNode.removeChild(element);
                    element.classList.remove("cg_recaptcha_not_valid_in_gallery_form_error");
                    element.classList.add("cg_hide");
                };

                var cgOnloadCallbackInGallery = function() {
                    grecaptcha.render(cgRecaptchaInGalleryForm, {
                        'sitekey' : ReCaKey,
                        'callback' : 'cgCaRoReCallbackInGallery'
                    });
                };
            </script>
            <script src="https://www.google.com/recaptcha/api.js?onload=cgOnloadCallbackInGallery&render=explicit&hl=<?php echo $field['ReCaLang']; ?>"
                    async defer>
            </script>


            <?php


        }




    }

    echo "<div class='cg_form_div cg_form_upload_submit_div' >";
    echo "<input type='submit' name='cg_form_submit' class='cg_users_upload_submit' data-cg-gid='$galeryID' value='$language_sendUpload'>";
    echo "<p class='cg_input_error cg_hide'></p>";
    echo "</div>";

    echo "</form>";
echo "<div id='cgGalleryUploadFormTextBefore$galeryID' class='cgGalleryUploadFormTextBefore' data-cg-gid='$galeryID'>";

echo contest_gal1ery_convert_for_html_output($options['pro']['GalleryUploadTextAfter']);

echo "</div>";

}

echo "</div>";

echo "</div>";

?>