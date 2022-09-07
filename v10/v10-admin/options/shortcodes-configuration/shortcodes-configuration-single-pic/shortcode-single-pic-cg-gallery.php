<?php

echo <<<HEREDOC

<div  class="cg_view cgSinglePicOptions cg_short_code_single_pic_configuration_cg_gallery_container cg_short_code_single_pic_configuration_container cgViewHelper2">
<div class='cg_view_container'>

HEREDOC;

$gallerySlideOutDeprecated = '';

if(floatval($galleryDbVersion)<15.05){

    $gallerySlideOutDeprecated = '<br><span class="cg_view_option_title_note"><span class="cg_color_red">NOTE:</span> deprecated,<br>not available in future galleries</span>';

echo <<<HEREDOC
<div class='cg_view_options_rows_container'>
        <p class='cg_view_options_rows_container_title'>Gallery slide out, slider view or blog view</p>
        <div class='cg_view_options_row'>
                <div class='cg_view_option cg_view_option_full_width'>
                    <div class='cg_view_option_title'>
                        <p>Open file image style<br><span class="cg_view_option_title_note">Select how a file image should be opened on click in a gallery</span></p>
                    </div>
                    <div class='cg_view_option_radio_multiple'>
                        <div class='cg_view_option_radio_multiple_container AllowGalleryScriptContainer'>
                            <div class='cg_view_option_radio_multiple_title'>
                                Gallery slide out$gallerySlideOutDeprecated
                            </div>
                            <div class='cg_view_option_radio_multiple_input'>
                                <input type="radio" name="AllowGalleryScript" class="AllowGalleryScript cg_view_option_radio_multiple_input_field"  $AllowGalleryScript  />
                            </div>
                        </div>
                        <div class='cg_view_option_radio_multiple_container SliderFullWindowContainer'>
                            <div class='cg_view_option_radio_multiple_title'>
                                Full window slider
                            </div>
                            <div class='cg_view_option_radio_multiple_input'>
                                <input type="radio" name="SliderFullWindow" class="SliderFullWindow cg_view_option_radio_multiple_input_field"  $SliderFullWindow   />
                            </div>
                        </div>
                        <div class='cg_view_option_radio_multiple_container BlogLookFullWindowContainer'>
                            <div class='cg_view_option_radio_multiple_title'>
                                Full window blog view
                            </div>
                            <div class='cg_view_option_radio_multiple_input'>
                                <input type="radio" name="BlogLookFullWindow" class="BlogLookFullWindow cg_view_option_radio_multiple_input_field"  $BlogLookFullWindow  />
                            </div>
                        </div>
                </div>
            </div>
        </div>
HEREDOC;
}else{
    $gallerySlideOutDeprecated = '<br><span class="cg_view_option_title_note"><b>NOTE:</b> "Gallery slide out" is deprecated and not available since plugin version 15.0.5</span>';
    echo <<<HEREDOC
<div class='cg_view_options_rows_container'>
        <p class='cg_view_options_rows_container_title'>Gallery slide out, slider view or blog view</p>
        <div class='cg_view_options_row'>
                <div class='cg_view_option cg_view_option_full_width'>
                    <div class='cg_view_option_title'>
                        <p>Open file image style<br><span class="cg_view_option_title_note">Select how a file image should be opened on click in a gallery</span>$gallerySlideOutDeprecated</p>
                    </div>
                    <div class='cg_view_option_radio_multiple'>
                        <div class='cg_view_option_radio_multiple_container SliderFullWindowContainer'>
                            <div class='cg_view_option_radio_multiple_title'>
                                Full window slider
                            </div>
                            <div class='cg_view_option_radio_multiple_input'>
                                <input type="radio" name="SliderFullWindow" class="SliderFullWindow cg_view_option_radio_multiple_input_field"  $SliderFullWindow   />
                            </div>
                        </div>
                        <div class='cg_view_option_radio_multiple_container BlogLookFullWindowContainer'>
                            <div class='cg_view_option_radio_multiple_title'>
                                Full window blog view
                            </div>
                            <div class='cg_view_option_radio_multiple_input'>
                                <input type="radio" name="BlogLookFullWindow" class="BlogLookFullWindow cg_view_option_radio_multiple_input_field"  $BlogLookFullWindow  />
                            </div>
                        </div>
                </div>
            </div>
        </div>
HEREDOC;
}


$AllowComments1 = ($AllowComments==1) ? 'checked' : '';
$AllowComments2 = ($AllowComments==2) ? 'checked' : '';
$AllowComments0 = ($AllowComments==0) ? 'checked' : '';

echo <<<HEREDOC
        <div class='cg_view_options_row_container AllowCommentsParentContainer '>
        <p class="cg_view_options_row_container_title" >Comment options
        <br><span style="font-weight: normal;">Comment notification e-mail options can be configured 
<a class="cg_go_to_link cg_no_outline_and_shadow_on_focus" href="#" data-cg-go-to-link="CommentNotificationArea">here</a></span>
        </p>
        <div class='cg_view_options_row cg_go_to_target' data-cg-go-to-target="AllowCommentsArea">
                <div class='cg_view_option cg_view_option_full_width AllowCommentsContainer'>
                    <div class='cg_view_option_radio_multiple'>
                        <div class='cg_view_option_radio_multiple_container'>
                            <div class='cg_view_option_radio_multiple_title'>
                                Show comments<br>and allow to comment
                            </div>
                            <div class='cg_view_option_radio_multiple_input'>
                                <input type="radio" name="AllowComments" class="cg_view_option_radio_multiple_input_field "  $AllowComments1 value="1"  />
                            </div>
                        </div>
                        <div class='cg_view_option_radio_multiple_container'>
                            <div class='cg_view_option_radio_multiple_title'>
                                Show comments only
                            </div>
                            <div class='cg_view_option_radio_multiple_input'>
                                <input type="radio" name="AllowComments" class="cg_view_option_radio_multiple_input_field "  $AllowComments2 value="2"    />
                            </div>
                        </div>
                        <div class='cg_view_option_radio_multiple_container'>
                            <div class='cg_view_option_radio_multiple_title'>
                                Disable comments
                            </div>
                            <div class='cg_view_option_radio_multiple_input'>
                                <input type="radio" name="AllowComments" class="cg_view_option_radio_multiple_input_field "   $AllowComments0 value="0"  />
                            </div>
                        </div>
                </div>
            </div>
        </div>
HEREDOC;


echo <<<HEREDOC
<div class='cg_view_options_row'>
    <div  class='cg_view_option cg_border_top_none  cg_view_option_full_width  cg_view_option_flex_flow_column AllowCommentsContainer'>
        <div class='cg_view_option_title cg_view_option_title_full_width'>
        <p>Comments date format shown in frontend</p>
        </div>
        <div class="cg_view_option_select">
        <select name="CommentsDateFormat">
HEREDOC;

foreach($CommentsDateFormatNamePathSelectedValuesArray as $CommentsDateFormatNamePathSelectedValuesArrayValue){
    $CommentsDateFormatNamePathSelectedValuesArrayValueSelected = '';
    if($CommentsDateFormatNamePathSelectedValuesArrayValue==$CommentsDateFormat){
        $CommentsDateFormatNamePathSelectedValuesArrayValueSelected = 'selected';
    }
    echo "<option value='$CommentsDateFormatNamePathSelectedValuesArrayValue' $CommentsDateFormatNamePathSelectedValuesArrayValueSelected >$CommentsDateFormatNamePathSelectedValuesArrayValue</option>";
}

echo <<<HEREDOC
                        <option value="YYYY-MM-DD">YYYY-MM-DD</option><option value="DD-MM-YYYY">DD-MM-YYYY</option><option value="MM-DD-YYYY">MM-DD-YYYY</option><option value="YYYY/MM/DD">YYYY/MM/DD</option><option value="DD/MM/YYYY">DD/MM/YYYY</option><option value="MM/DD/YYYY">MM/DD/YYYY</option><option value="YYYY.MM.DD">YYYY.MM.DD</option><option value="DD.MM.YYYY">DD.MM.YYYY</option><option value="MM.DD.YYYY">MM.DD.YYYY</option>
                               </select>
        </div>
    </div>
</div>
HEREDOC;

// only json option, not in database available
if(!isset($jsonOptions[$GalleryID]['visual']['EnableEmojis'])){
    $EnableEmojis = '1';
}else{
    $EnableEmojis = $jsonOptions[$GalleryID]['visual']['EnableEmojis'];
}

echo <<<HEREDOC
        <div class="cg_view_options_row">
                <div class="cg_view_option cg_view_option_100_percent cg_border_top_none" >
                    <div class="cg_view_option_title">
                        <p>Enable emojis</p>
                    </div>
                    <div class="cg_view_option_checkbox cg_view_option_checked">
                        <input type="checkbox" name="multiple-pics[cg_gallery][visual][EnableEmojis]" class="cg_shortcode_checkbox" checked="$EnableEmojis">
                    </div>
                </div>
        </div>
HEREDOC;

if(!empty($jsonOptions[$GalleryID]['general']['HideCommentNameField'])){
    $HideCommentNameField = '1';
}else{
    $HideCommentNameField = '0';
}


echo <<<HEREDOC
        <div class="cg_view_options_row">
                <div class="cg_view_option cg_view_option_100_percent cg_border_top_none" >
                    <div class="cg_view_option_title">
                        <p>Hide enter "Name" in comments area for not logged in users<br>
                        <span class="cg_view_option_title_note">
                        Only comment textarea will be visible and required to enter<br>Comment form translations (for name, comment etc.)<br>can be found
<a class="cg_go_to_link cg_no_outline_and_shadow_on_focus" href="#" data-cg-go-to-link="TranslationsCommentFormArea">here</a>
<br><strong><span class="cg_color_red">NOTE:</span> If logged in user comment then "Nickname" (WordPress profile field) and "Profile image" (available in "Edit registration form") will be shown</strong>
</span></p>
                    </div>
                    <div class="cg_view_option_checkbox cg_view_option_checked">
                        <input type="checkbox" name="multiple-pics[cg_gallery][general][HideCommentNameField]" class="cg_shortcode_checkbox" checked="$HideCommentNameField">
                    </div>
                </div>
        </div>
HEREDOC;

// only json option, not in database available
if(!isset($jsonOptions[$GalleryID]['pro']['CheckLoginComment'])){
    $CheckLoginComment = '0';
}else{
    $CheckLoginComment = $jsonOptions[$GalleryID]['pro']['CheckLoginComment'];
}

echo <<<HEREDOC
        <div class="cg_view_options_row">
                <div class="cg_view_option cg_view_option_100_percent cg_border_top_none $cgProFalse" >
                    <div class="cg_view_option_title">
                        <p>Allow only logged in users to comment</p>
                    </div>
                    <div class="cg_view_option_checkbox cg_view_option_checked">
                        <input type="checkbox" name="multiple-pics[cg_gallery][pro][CheckLoginComment]" class="cg_shortcode_checkbox" checked="$CheckLoginComment">
                    </div>
                </div>
        </div>
        </div>
HEREDOC;

if(!isset($jsonOptions[$GalleryID]['visual']['EnableSwitchStyleImageViewButton'])){
    $jsonOptions[$GalleryID]['visual']['EnableSwitchStyleImageViewButton'] = 0;
}

if(!isset($jsonOptions[$GalleryID]['visual']['SwitchStyleImageViewButtonOnlyImageView'])){
    $jsonOptions[$GalleryID]['visual']['SwitchStyleImageViewButtonOnlyImageView'] = 0;
}

$FullSizeSlideOutStartContainer = '';

if(floatval($galleryDbVersion)<15.05){
    $FullSizeSlideOutStartContainer = <<<HEREDOC
            <div class='cg_view_options_row'>
                <div class='cg_view_option cg_view_option_100_percent   cg_border_top_none FullSizeSlideOutStartContainer'>
                    <div class='cg_view_option_title'>
                        <p>"Gallery slide out" has to be activated above<br>Start gallery full window view<br>
        as slide out by clicking an image<br><span class="cg_view_option_title_note">Will not start automatically full window when clicking image in slider view</span></p>
                    </div>
                    <div class='cg_view_option_checkbox'>
                        <input type="checkbox" name="FullSizeSlideOutStart" class="FullSizeSlideOutStart"  $FullSizeSlideOutStart  />
                    </div>
                </div>
                </div>
HEREDOC;
}


echo <<<HEREDOC
        <div style='padding:0;margin:0;' class="cg_image_view_other_options_then_comment_options">
            <div class='cg_go_to_target' data-cg-go-to-target="OpenedImageStyleContainer">
            <div class='cg_view_options_row GalleryStyleContainer'>
                        <div class='cg_view_option cg_view_option_full_width cg_border_bottom_none'>
                        <div class='cg_view_option_title'>
                                <p>Opened file image color style<br><span class="cg_view_option_title_note">Top controls color style can be configured <a class="cg_go_to_link cg_no_outline_and_shadow_on_focus" href="#" data-cg-go-to-link="TopControlsStyleContainer">here</a></span></p>                            
                        </div>
                        <div class='cg_view_option_radio_multiple'>
                            <div class='cg_view_option_radio_multiple_container GalleryStyleCenterWhiteContainer'>
                                <div class='cg_view_option_radio_multiple_title'>
                                    bright style
                                </div>
                                <div class='cg_view_option_radio_multiple_input'>
                                     <input type="radio" name="GalleryStyle" class="GalleryStyle cg_view_option_radio_multiple_input_field"  $GalleryStyleCenterWhiteChecked  value="center-white" />
                                </div>
                            </div>
                            <div class='cg_view_option_radio_multiple_container GalleryStyleCenterBlackContainer'>
                                <div class='cg_view_option_radio_multiple_title'>
                                    dark style
                                </div>
                                <div class='cg_view_option_radio_multiple_input'>
                                    <input type="radio" name="GalleryStyle" class="GalleryStyle cg_view_option_radio_multiple_input_field"  $GalleryStyleCenterBlackChecked  value="center-black" >
                                </div>
                            </div>
                    </div>
                </div>
            </div>
             <div class='cg_view_options_row'>
                        <div class='cg_view_option  cg_view_option_50_percent cg_border_top_right_none  cg_border_top_none EnableSwitchStyleImageViewButtonContainer'>
                            <div class='cg_view_option_title'>
                                <p>Enable switch color style button<br><span class="cg_view_option_title_note">Will also switch style of top controls</span></p>
                            </div>
                            <div class='cg_view_option_checkbox'>
                                <input type="checkbox" name="multiple-pics[cg_gallery][visual][EnableSwitchStyleImageViewButton]" checked="{$jsonOptions[$GalleryID]['visual']['EnableSwitchStyleImageViewButton']}" class="cg_shortcode_checkbox EnableSwitchStyleImageViewButton">
                            </div>
                        </div>
                        <div class='cg_view_option cg_view_option_50_percent  cg_border_top_none cg_border_left_none SwitchStyleImageViewButtonOnlyImageViewContainer'>
                            <div class='cg_view_option_title cg_view_option_title_quarter'>
                                <p>Switch style only of opened file image (or file images in blog view)<br><span class="cg_view_option_title_note">Enable switch color style button first.<br>Top controls style will not be switched if activated.</span></p>
                            </div>
                            <div class='cg_view_option_checkbox cg_view_option_title_quarter'>
                                <input type="checkbox" name="multiple-pics[cg_gallery][visual][SwitchStyleImageViewButtonOnlyImageView]" checked="{$jsonOptions[$GalleryID]['visual']['SwitchStyleImageViewButtonOnlyImageView']}" class="cg_shortcode_checkbox SwitchStyleImageViewButtonOnlyImageView">
                            </div>
                        </div>
            </div>
        </div>
            
            <div class='cg_view_options_row'>
                    <div class='cg_view_option cg_view_option_full_width cg_border_top_none'>
                        <div class='cg_view_option_title'>
                            <p>Slide effect</p>
                        </div>
                        <div class='cg_view_option_radio_multiple'>
                            <div class='cg_view_option_radio_multiple_container SlideTransitionTranslateXContainer'>
                                <div class='cg_view_option_radio_multiple_title'>
                                    horizontal
                                </div>
                                <div class='cg_view_option_radio_multiple_input'>
                                         <input type="radio" name="SlideTransition" class="SlideTransition cg_view_option_radio_multiple_input_field"  $SlideHorizontal  value="translateX" />
                                </div>
                            </div>
                            <div class='cg_view_option_radio_multiple_container SlideTransitionSlideVerticalContainer'>
                                <div class='cg_view_option_radio_multiple_title'>
                                    vertical
                                </div>
                                <div class='cg_view_option_radio_multiple_input'>
                                    <input type="radio" name="SlideTransition" class="SlideVertical cg_view_option_radio_multiple_input_field"  $SlideVertical  value="slideDown" >
                                </div>
                            </div>
                    </div>
                </div>
            </div>
            $FullSizeSlideOutStartContainer
HEREDOC;

echo <<<HEREDOC
            <div class='cg_view_options_row'>
                <div class='cg_view_option cg_view_option_50_percent cg_border_right_none  cg_border_top_none  ImageViewFullWindowContainer'>
                    <div class='cg_view_option_title'>
                        <p>Enable full window button</p>
                    </div>
                    <div class='cg_view_option_checkbox'>
                        <input type="checkbox" name="ImageViewFullWindow" class="ImageViewFullWindow"  $ImageViewFullWindow  >
                    </div>
                </div>
                <div class='cg_view_option cg_view_option_50_percent  cg_border_top_none  ImageViewFullScreenContainer'>
                    <div class='cg_view_option_title cg_view_option_title_quarter'>
                        <p>Enable full screen button<br><span class="cg_view_option_title_note">Will appear when joining full window</span></p>
                    </div>
                    <div class='cg_view_option_checkbox cg_view_option_title_quarter'>
                        <input type="checkbox" name="ImageViewFullScreen" class="ImageViewFullScreen"  $ImageViewFullScreen  />
                    </div>
                </div>
            </div>

            <div class='cg_view_options_row'>
                <div class='cg_view_option cg_view_option_50_percent cg_border_right_none  cg_border_top_none  OriginalSourceLinkInSliderContainer'>
                    <div class='cg_view_option_title cg_view_option_title_quarter'>
                        <p>Download button original file source</p>
                    </div>
                    <div class='cg_view_option_checkbox cg_view_option_title_quarter'>
                        <input type="checkbox" name="OriginalSourceLinkInSlider" class="OriginalSourceLinkInSlider"  $OriginalSourceLinkInSlider   />
                    </div>
                </div>
                <div class='cg_view_option cg_view_option_50_percent  cg_border_top_none  CopyImageLinkContainer'>
                    <div class='cg_view_option_title cg_view_option_title_quarter'>
                        <p>Copy file link button<br>
                        <span class="cg_view_option_title_note">
                        Will not appear if blog view<br>is first view in order.<br>
                        Image link copied translation<br>can be found 
                        <a class="cg_go_to_link cg_no_outline_and_shadow_on_focus" href="#" data-cg-go-to-link="l_ImageLinkCopied">here</a>
                        </span></p>
                    </div>
                    <div class='cg_view_option_checkbox cg_view_option_title_quarter'>
                        <input type="checkbox" name="CopyImageLink" class="CopyImageLink"  $CopyImageLink   />
                    </div>
                </div>
            </div>
HEREDOC;

$ShowExifModel = (!empty($jsonOptions[$GalleryID]['general']['ShowExifModel']) OR !isset($jsonOptions[$GalleryID]['general']['ShowExifModel'])) ? 'checked' : '';
$ShowExifApertureFNumber = (!empty($jsonOptions[$GalleryID]['general']['ShowExifApertureFNumber']) OR !isset($jsonOptions[$GalleryID]['general']['ShowExifApertureFNumber'])) ? 'checked' : '';
$ShowExifExposureTime = (!empty($jsonOptions[$GalleryID]['general']['ShowExifExposureTime']) OR !isset($jsonOptions[$GalleryID]['general']['ShowExifExposureTime'])) ? 'checked' : '';
$ShowExifISOSpeedRatings = (!empty($jsonOptions[$GalleryID]['general']['ShowExifISOSpeedRatings']) OR !isset($jsonOptions[$GalleryID]['general']['ShowExifISOSpeedRatings'])) ? 'checked' : '';
$ShowExifFocalLength = (!empty($jsonOptions[$GalleryID]['general']['ShowExifFocalLength']) OR !isset($jsonOptions[$GalleryID]['general']['ShowExifFocalLength'])) ? 'checked' : '';
$ShowExifDateTimeOriginal = (!empty($jsonOptions[$GalleryID]['general']['ShowExifDateTimeOriginal'])) ? 'checked' : '';// another condition because of possible pro feature
$ShowExifDateTimeOriginalFormat = (!empty($jsonOptions[$GalleryID]['general']['ShowExifDateTimeOriginalFormat'])) ? $jsonOptions[$GalleryID]['general']['ShowExifDateTimeOriginalFormat'] : 'YYYY-MM-DD';


echo <<<HEREDOC
            <div class='cg_view_options_row'>
HEREDOC;

if(function_exists('exif_read_data')){

    echo <<<HEREDOC
            
                <div class='cg_view_option cg_view_option_100_percent cg_border_top_none  ShowExifContainer'>
                    <div class='cg_view_option_title'>
                        <p>Show EXIF data an image file type<br><span class="cg_view_option_title_note">If an image has a EXIF data</span></p>
                    </div>
                    <div class='cg_view_option_checkbox'>
                        <input type="checkbox" name="ShowExif" class="ShowExif"  $ShowExif   />
                    </div>
                </div>
           </div>

HEREDOC;

} else{

    echo <<<HEREDOC
            <div class='cg_view_option cg_view_option cg_border_top_none  cg_view_option_50_percent'>
                    <div class='cg_view_option_title'>
                        <p>Show EXIF data an image file type can not be activated.<br>Please contact your provider<br>to enable exif_read_data function.</p>
                    </div>
                </div>
            </div>

HEREDOC;

}

$showExifDateTimeRepairFrontendNote = '';

if(floatval($galleryDbVersion)<floatval(cg_get_db_version())){
    $showExifDateTimeRepairFrontendNote = '<br><strong>NOTE:</strong> to display original date of images added before 12.2.3 version<br>please use "Status, repair ...." button at the top and click "Repair frontend".<br>Original image date will be added to activated images if EXIF data contains some.';
}

echo <<<HEREDOC

<div class="cg_view_options_row">
                <div class="cg_view_option cg_view_option_full_width cg_border_top_bottom_none ShowExifOption">
                    <div class="cg_view_option_title ">
                        <p>EXIF data to show in frontend<br><span class="cg_view_option_title_note">Select which EXIF data should be shown.<br>Images might not have EXIF data which can be shown.$showExifDateTimeRepairFrontendNote</span></p>
                    </div>                    
            </div>
        </div>

<div class='cg_view_options_row'>

    <div  class='cg_view_option cg_border_top_bottom_none  cg_border_right_none $cgProFalse ShowExifOption'>
        <div  class='cg_view_option_title'>
            <p>Original image date</p>
        </div>
        <div class='cg_view_option_checkbox'>
            <input type="checkbox" name="ShowExifDateTimeOriginal" class="ShowExifDateTimeOriginal" $ShowExifDateTimeOriginal><br/>
        </div>

    </div>

    <div  class='cg_view_option cg_border_top_none  cg_border_top_bottom_none  cg_border_left_right_none cg_view_option_flex_flow_column $cgProFalse  ShowExifOption'>
        <div class='cg_view_option_title cg_view_option_title_full_width'>
        <p>Original image date format<br>to show in frontend</p>
        </div>
        <div class="cg_view_option_select">
        <select name="ShowExifDateTimeOriginalFormat" class="$cgProFalse" >
HEREDOC;


foreach($ShowExifDateTimeOriginalFormatNamePathSelectedValuesArray as $ShowExifDateTimeOriginalFormatNamePathArrayValue){
    $ShowExifDateTimeOriginalFormatNamePathArrayValueSelected = '';
    if($ShowExifDateTimeOriginalFormatNamePathArrayValue==$ShowExifDateTimeOriginalFormat){
        $ShowExifDateTimeOriginalFormatNamePathArrayValueSelected = 'selected';
    }
    echo "<option value='$ShowExifDateTimeOriginalFormatNamePathArrayValue' $ShowExifDateTimeOriginalFormatNamePathArrayValueSelected >$ShowExifDateTimeOriginalFormatNamePathArrayValue</option>";
}

echo <<<HEREDOC
                        <option value="YYYY-MM-DD">YYYY-MM-DD</option><option value="DD-MM-YYYY">DD-MM-YYYY</option><option value="MM-DD-YYYY">MM-DD-YYYY</option><option value="YYYY/MM/DD">YYYY/MM/DD</option><option value="DD/MM/YYYY">DD/MM/YYYY</option><option value="MM/DD/YYYY">MM/DD/YYYY</option><option value="YYYY.MM.DD">YYYY.MM.DD</option><option value="DD.MM.YYYY">DD.MM.YYYY</option><option value="MM.DD.YYYY">MM.DD.YYYY</option>
                               </select>
        </div>
    </div>

    <div  class='cg_view_option cg_border_top_bottom_none cg_border_left_none ShowExifOption'>
        <div class='cg_view_option_title cg_border_top_bottom_none cg_border_right_none'>
        <p>Camera model</p>
        </div>
        <div class='cg_view_option_checkbox'>
        <input type="checkbox" name="ShowExifModel" class="ShowExifModel" $ShowExifModel><br/>
        </div>
    </div>

    
</div>
    
 <div class='cg_view_options_row'>
 
    <div  class='cg_view_option cg_view_option_25_percent cg_border_top_bottom_none cg_border_right_none ShowExifOption '>
        <div class='cg_view_option_title'>
        <p>Aperture</p>
        </div>
        <div class='cg_view_option_checkbox'>
        <input type="checkbox" name="ShowExifApertureFNumber" class="ShowExifApertureFNumber" $ShowExifApertureFNumber><br/>
        </div>
    </div>

    <div  class='cg_view_option cg_view_option_25_percent cg_border_top_bottom_none  cg_border_left_right_none  ShowExifOption'>
        <div  class='cg_view_option_title'>
        <p>Exposure time</p>
        </div>
        <div class='cg_view_option_checkbox'>
        <input type="checkbox" name="ShowExifExposureTime" class="ShowExifExposureTime" $ShowExifExposureTime><br/>
        </div>
    </div>
   
    <div  class='cg_view_option cg_view_option_25_percent cg_border_top_bottom_none  cg_border_left_right_none ShowExifOption'>
        <div class='cg_view_option_title'>
        <p>ISO</p>
        </div>
        <div class='cg_view_option_checkbox'>
        <input type="checkbox" name="ShowExifISOSpeedRatings" class="ShowExifISOSpeedRatings" $ShowExifISOSpeedRatings><br/>
        </div>
    </div>

    <div  class='cg_view_option cg_view_option_25_percent cg_border_top_bottom_none  cg_border_left_none ShowExifOption'>
        <div class='cg_view_option_title'>
        <p>Focal length</p>
        </div>
        <div class='cg_view_option_checkbox'>
        <input type="checkbox" name="ShowExifFocalLength" class="ShowExifFocalLength" $ShowExifFocalLength><br/>
        </div>
    </div>
</div>
<div class='cg_view_options_row cg_view_options_row_empty_placeholder ShowExifOption' style="padding-bottom: 15px;border-left: thin solid black;border-right: thin solid black;box-sizing: border-box;">

</div>


HEREDOC;

echo <<<HEREDOC
            <div class='cg_view_options_row'>
                <div class='cg_view_option cg_view_option_100_percent  ShowNicknameContainer $cgProFalse'>
                    <div class='cg_view_option_title cg_view_option_title_quarter'>
                        <p>Show "Nickname" who uploaded file<br><span class="cg_view_option_title_note">If a registered user uploaded a file</span></p>
                    </div>
                    <div class='cg_view_option_checkbox cg_view_option_title_quarter'>
                        <input type="checkbox" name="ShowNickname" class="ShowNickname"  $ShowNickname  >
                    </div>
                </div>
            </div>
HEREDOC;

$beforeSinceV14Explanation = '';
$beforeSinceV14Disabled = '';

// is ok if it works for old galleries also, only registered user has to have new since v14 role  or role configured in reg options since v14
if(intval($galleryDbVersion)<14 AND empty($cgProFalse)){
  //  $beforeSinceV14Disabled = 'cg_disabled';
  //  $beforeSinceV14Explanation = '<br><span class="cg_color_red">NOTE: </span> Available only for galleries created or copied in plugin version 14 or higher';
}

echo <<<HEREDOC
            <div class='cg_view_options_row'>
                <div class='cg_view_option cg_view_option_100_percent cg_border_top_none  ShowProfileImageContainer $cgProFalse$beforeSinceV14Disabled'>
                    <div class='cg_view_option_title cg_view_option_title_quarter'>
                        <p>Show "Profile image" who uploaded file<br><span class="cg_view_option_title_note">If a registered user uploaded a file<br>"Profile image" form field has to be added in "Edit registration form"$beforeSinceV14Explanation</span></p>
                    </div>
                    <div class='cg_view_option_checkbox cg_view_option_title_quarter'>
                        <input type="checkbox" name="ShowProfileImage" class="ShowProfileImage"  $ShowProfileImage  >
                    </div>
                </div>
            </div>
HEREDOC;

echo <<<HEREDOC
        </div>
    </div>
HEREDOC;


echo <<<HEREDOC

   

   <div class='cg_view_options_rows_container'>

        <p class='cg_view_options_rows_container_title'>Original source link only</p>

        <div class='cg_view_options_row'>
            <div class='cg_view_option cg_view_option_100_percent FullSizeImageOutGalleryContainer'>
                <div class='cg_view_option_title'>
                    <p>Forward directly to original source after clicking a file image<br><span class="cg_view_option_title_note">Configuration of voting out of gallery is possible. Only for gallery views. Slider and blog view will work as usual.</span></p>
                </div>
                <div class='cg_view_option_radio cg_margin_top_5'>
                    <input type="radio" name="FullSizeImageOutGallery" class="FullSizeImageOutGallery"  $FullSizeImageOutGallery  />
                </div>
            </div>
        </div>

    </div>

    <div class='cg_view_options_rows_container'>


        <p class='cg_view_options_rows_container_title'>Only gallery view</p>

        <div class='cg_view_options_row'>
            <div class='cg_view_option cg_view_option_100_percent OnlyGalleryViewContainer'>
                <div class='cg_view_option_title'>
                    <p>Make files unclickable<br>Good for displaying images only<br><span class="cg_view_option_title_note">Files images can not be clicked. Configuration of voting out of gallery is possible. Only for gallery views. Slider and blog view will work as usual.</span></p>
                </div>
                <div class='cg_view_option_radio cg_margin_top_5'>
                    <input type="radio" name="OnlyGalleryView" class="OnlyGalleryView"  $OnlyGalleryView  />
                </div>
            </div>
        </div>

    </div>
    
HEREDOC;

echo <<<HEREDOC

    </div>
</div>
HEREDOC;
