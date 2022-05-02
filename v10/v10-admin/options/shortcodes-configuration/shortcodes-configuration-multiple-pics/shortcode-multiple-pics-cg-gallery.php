<?php

echo <<<HEREDOC

<div class="cg_view cgMultiplePicsOptions cg_short_code_multiple_pics_configuration_cg_gallery_container cg_short_code_multiple_pics_configuration_container cgViewHelper1 cg_active">
<div class='cg_view_container'>

HEREDOC;

echo <<<HEREDOC

<div class='cg_view_options_row'>
    <div class='cg_view_option'>
        <div class='cg_view_option_title'>
        <p>Number of images per screen<br><span class="cg_view_option_title_note">Pagination</span></p>
        </div>
        <div class='cg_view_option_input'>
        <input type="text" name="PicsPerSite" class="PicsPerSite" maxlength="3" value="$PicsPerSite"><br/>
        </div>
    </div>

    <div  class='cg_view_option cg_border_left_right_none'>
        <div class='cg_view_option_title'>
        <p>Enable full window button</p>
        </div>
        <div class='cg_view_option_checkbox'>
        <input type="checkbox" name="FullSizeGallery" class="FullSizeGallery" $FullSizeGallery><br/>
        </div>
    </div>

    <div  class='cg_view_option'>
        <div  class='cg_view_option_title'>
        <p>Enable full screen button<br><span class="cg_view_option_title_note">Will appear when joining full window</span></p>
        </div>
        <div class='cg_view_option_checkbox'>
        <input type="checkbox" name="FullSize" class="FullSize" $FullSize><br/>
        </div>
    </div>
</div>

HEREDOC;

echo <<<HEREDOC


<div class='cg_view_options_row'>
    <div  class='cg_view_option cg_view_option_50_percent cg_border_top_right_bottom_none'>
        <div class='cg_view_option_title'>
        <p>Allow search for images<br/><span class="cg_view_option_title_note">Search by fields content, categories, picture name or EXIF data - if available</span></p>
        </div>
        <div  class='cg_view_option_checkbox'>
        <input type="checkbox" name="Search" class="Search" $Search><br/>
        </div>
    </div>

    <div  class='cg_view_option cg_view_option_50_percent cg_border_top_bottom_none AllowSortContainer'>
        <div class='cg_view_option_title'>
        <p>Allow sort<br/><span class="cg_view_option_title_note">Order by rating is not available if <br>"Show only user votes" or <br>"Hide voting until user vote" is activated</span></p>
        </div>
        <div  class='cg_view_option_checkbox'>
        <input type="checkbox" name="AllowSort" class="AllowSort"  $AllowSort><br/>
        </div>
    </div>
</div>

<div class='cg_view_options_row'>
    <div class='cg_view_option cg_view_option_full_width cgAllowSortOptionsContainerMain'>
        <div class='cg_view_option_title'>
        <p>Allow sort options<br><span class="cgAllowSortDependsOnMessage cg_hide" >Allow sort has to be activated</span></p>
        </div>
        <div>
HEREDOC;

        $cgDateDescSortCheck = (in_array('date-desc', $AllowSortOptionsArray)) ? '' : 'cg_unchecked';
        $cgDateAscSortCheck = (in_array('date-asc', $AllowSortOptionsArray)) ? '' : 'cg_unchecked';
        $cgRateDescSortCheck = (in_array('rate-desc', $AllowSortOptionsArray)) ? '' : 'cg_unchecked';
        $cgRateAscSortCheck = (in_array('rate-asc', $AllowSortOptionsArray)) ? '' : 'cg_unchecked';
        $cgRateDescAverageSortCheck = (in_array('rate-average-desc', $AllowSortOptionsArray)) ? '' : 'cg_unchecked';
        $cgRateAscAverageSortCheck = (in_array('rate-average-asc', $AllowSortOptionsArray)) ? '' : 'cg_unchecked';
        $cgRateDescSumSortCheck = (in_array('rate-sum-desc', $AllowSortOptionsArray)) ? '' : 'cg_unchecked';
        $cgRateAscSumSortCheck = (in_array('rate-sum-asc', $AllowSortOptionsArray)) ? '' : 'cg_unchecked';
        $cgCommentDescSortCheck = (in_array('comment-desc', $AllowSortOptionsArray)) ? '' : 'cg_unchecked';
        $cgCommentAscSortCheck = (in_array('comment-asc', $AllowSortOptionsArray)) ? '' : 'cg_unchecked';
        $cgRandomSortCheck = (in_array('random', $AllowSortOptionsArray)) ? '' : 'cg_unchecked';

echo <<<HEREDOC

        <input type='hidden' name='AllowSortOptionsArray[]' value='date-desc' class='cg-allow-sort-input' />
        <input type='hidden' name='AllowSortOptionsArray[]' value='date-asc' class='cg-allow-sort-input' />
        <input type='hidden' name='AllowSortOptionsArray[]' value='rate-desc' class='cg-allow-sort-input' />
        <input type='hidden' name='AllowSortOptionsArray[]' value='rate-asc' class='cg-allow-sort-input' />
        <input type='hidden' name='AllowSortOptionsArray[]' value='rate-average-desc' class='cg-allow-sort-input' />
        <input type='hidden' name='AllowSortOptionsArray[]' value='rate-average-asc' class='cg-allow-sort-input' />
        <input type='hidden' name='AllowSortOptionsArray[]' value='rate-sum-desc' class='cg-allow-sort-input' />
        <input type='hidden' name='AllowSortOptionsArray[]' value='rate-sum-asc' class='cg-allow-sort-input' />
        <input type='hidden' name='AllowSortOptionsArray[]' value='comment-desc' class='cg-allow-sort-input' />
        <input type='hidden' name='AllowSortOptionsArray[]' value='comment-asc' class='cg-allow-sort-input' />
        <input type='hidden' name='AllowSortOptionsArray[]' value='random' class='cg-allow-sort-input' />

        <div class="cgAllowSortOptionsContainer">
        <label class="cg-allow-sort-option $cgDateDescSortCheck" data-cg-target="date-desc"><span class="cg-allow-sort-option-cat">Date desc</span><span class="cg-allow-sort-option-icon"></span></label>
        <label class="cg-allow-sort-option $cgDateAscSortCheck" data-cg-target="date-asc"><span class="cg-allow-sort-option-cat">Date asc</span><span class="cg-allow-sort-option-icon"></span></label>
        <label class="cg-allow-sort-option $cgRateDescSortCheck" data-cg-target="rate-desc"><span class="cg-allow-sort-option-cat">Rating desc<br><small><strong>for one star voting</strong></small></span><span class="cg-allow-sort-option-icon"></span></label>
        <label class="cg-allow-sort-option $cgRateAscSortCheck" data-cg-target="rate-asc"><span class="cg-allow-sort-option-cat">Rating asc<br><small><strong>for one star voting</strong></small></span><span class="cg-allow-sort-option-icon"></span></label>
        <label  class="cg-allow-sort-option $cgRateDescAverageSortCheck cg_disabled" data-cg-target="rate-average-desc"><span style="margin-left: 3px;" class="cg-allow-sort-option-cat">Rating average desc<br><strong>for multiple stars<br>deprecated</strong></span></label>
        <label class="cg-allow-sort-option $cgRateAscAverageSortCheck cg_disabled" data-cg-target="rate-average-asc"><span style="margin-left: 3px;"  class="cg-allow-sort-option-cat">Rating average asc<br><strong>for multiple stars<br>deprecated</strong></span></label>
        <label class="cg-allow-sort-option $cgRateDescSumSortCheck" data-cg-target="rate-sum-desc"><span class="cg-allow-sort-option-cat">Rating sum desc<br><small><strong>for multiple stars voting</strong></small></span><span class="cg-allow-sort-option-icon"></span></label>
        <label class="cg-allow-sort-option $cgRateAscSumSortCheck" data-cg-target="rate-sum-asc"><span class="cg-allow-sort-option-cat">Rating sum asc<br><small><strong>for multiple stars voting</strong></small></span><span class="cg-allow-sort-option-icon"></span></label>
        <label class="cg-allow-sort-option $cgCommentDescSortCheck" data-cg-target="comment-desc"><span class="cg-allow-sort-option-cat">Comments desc</span><span class="cg-allow-sort-option-icon"></span></label>
        <label class="cg-allow-sort-option $cgCommentAscSortCheck" data-cg-target="comment-asc"><span class="cg-allow-sort-option-cat">Comments asc</span><span class="cg-allow-sort-option-icon"></span></label>
        <label class="cg-allow-sort-option $cgRandomSortCheck" data-cg-target="random"><span class="cg-allow-sort-option-cat">Random</span><span class="cg-allow-sort-option-icon"></span></label>
        </div>
        </div>
    </div>
</div>

HEREDOC;

echo <<<HEREDOC

<div class='cg_view_options_row'>

    <div class='cg_view_option cg_view_option_flex_flow_column cg_border_top_none PreselectSortContainer'>
        <div class='cg_view_option_title cg_view_option_title_full_width'>
        <p>Preselect order<br>on page load<br><span class="cgPreselectSortMessage cg_view_option_title_note">Random sort has to be deactivated</span></p>
        </div>

        <div class='cg_view_option_select'>
        <select name='PreselectSort' class='PreselectSort'>
HEREDOC;


        $PreselectSort_date_descend_selected = ($PreselectSort == 'date_descend') ? 'selected' : '';
        $PreselectSort_date_ascend_selected = ($PreselectSort == 'date_ascend') ? 'selected' : '';
        $PreselectSort_rating_descend_selected = ($PreselectSort == 'rating_descend') ? 'selected' : '';
        $PreselectSort_rating_ascend_selected = ($PreselectSort == 'rating_ascend') ? 'selected' : '';
        $PreselectSort_rating_descend_average_selected = ($PreselectSort == 'rating_descend_average') ? 'selected' : '';
        $PreselectSort_rating_ascend_average_selected = ($PreselectSort == 'rating_ascend_average') ? 'selected' : '';
        $PreselectSort_rating_sum_descend_selected = ($PreselectSort == 'rating_sum_descend') ? 'selected' : '';
        $PreselectSort_rating_sum_ascend_selected = ($PreselectSort == 'rating_sum_ascend') ? 'selected' : '';
        $PreselectSort_comments_descend_selected = ($PreselectSort == 'comments_descend') ? 'selected' : '';
        $PreselectSort_comments_ascend_selected = ($PreselectSort == 'comments_ascend') ? 'selected' : '';


echo <<<HEREDOC

        <option value='date_descend' $PreselectSort_date_descend_selected>Date descending</option>
        <option value='date_ascend' $PreselectSort_date_ascend_selected>Date ascending</option>
        <option value='rating_descend' $PreselectSort_rating_descend_selected>Rating descending (for one star voting)</option>
        <option value='rating_ascend' $PreselectSort_rating_ascend_selected>Rating ascending (for one star voting)</option>
        <option value='rating_sum_descend' $PreselectSort_rating_sum_descend_selected>Rating sum descending (for multiple stars voting)</option>
        <option value='rating_sum_ascend' $PreselectSort_rating_sum_ascend_selected>Rating sum ascending (for multiple stars voting)</option>
        <option value='comments_descend' $PreselectSort_comments_descend_selected>Comments descending</option>
        <option value='comments_ascend' $PreselectSort_comments_ascend_selected>Comments ascending</option>
        </select>
        </div>

    </div>

    <div class='cg_view_option cg_border_top_right_left_none RandomSortContainer'>
        <div class='cg_view_option_title'>
            <p>Random sort<br><span class="cg_view_option_title_note">Each page load.<br>Random sort option<br>will be preselected<br>if allow sort is activated.</span></p>
        </div>
        <div  class='cg_view_option_checkbox'>
            <input type="checkbox" name="RandomSort" class="RandomSort" $RandomSort><br/>
        </div>
    </div>

    <div class='cg_view_option cg_border_top_none RandomSortButtonContainer'>
        <div class='cg_view_option_title'>
            <p>Random sort button</p>
        </div>
        <div  class='cg_view_option_checkbox'>
            <input type="checkbox" name="RandomSortButton" class="RandomSortButton" $RandomSortButton><br/>
        </div>
    </div>

</div>

HEREDOC;

if(!isset($jsonOptions[$GalleryID]['visual']['EnableSwitchStyleGalleryButton'])){
    $jsonOptions[$GalleryID]['visual']['EnableSwitchStyleGalleryButton'] = 0;
}

if(!isset($jsonOptions[$GalleryID]['visual']['SwitchStyleGalleryButtonOnlyTopControls'])){
    $jsonOptions[$GalleryID]['visual']['SwitchStyleGalleryButtonOnlyTopControls'] = 0;
}

echo <<<HEREDOC

<div class="cg_view_options_row">
            <div class="cg_view_option cg_view_option_100_percent cg_border_top_none" id="BorderRadiusContainer">
                <div class="cg_view_option_title">
                    <p>Round borders for all control elements and containers</p>
                </div>
                <div class="cg_view_option_checkbox cg_view_option_checked">
                    <input type="checkbox" name="BorderRadius" id="BorderRadius" $BorderRadius>
                </div>
            </div>
</div>

<div class='cg_go_to_target' data-cg-go-to-target="TopControlsStyleContainer" >
<div class='cg_view_options_row '  >
                <div class='cg_view_option cg_view_option_full_width cg_border_top_bottom_none'>
                    <div class='cg_view_option_title'>
                    <p>Top controls color style<br><span class="cg_view_option_title_note"><span class="cg_font_weight_bold">"In gallery upload form"</span> also included<br>Spinning loader color is also included<br>Opened image view color style can be configured <a class="cg_go_to_link cg_no_outline_and_shadow_on_focus" href="#" data-cg-go-to-link="OpenedImageStyleContainer">here</a></span></p>
                    </div>
                    <div class='cg_view_option_radio_multiple'>
                        <div class='cg_view_option_radio_multiple_container'>
                            <div class='cg_view_option_radio_multiple_title'>
                                Bright style
                            </div>
                            <div class='cg_view_option_radio_multiple_input'>
                                <input type="radio" name="FeControlsStyle" class="FeControlsStyleWhite cg_view_option_radio_multiple_input_field" $FeControlsStyleWhite value="white"/>
                            </div>
                        </div>
                        <div class='cg_view_option_radio_multiple_container'>
                            <div class='cg_view_option_radio_multiple_title'>
                                Dark style
                            </div>
                            <div class='cg_view_option_radio_multiple_input'>
                                <input type="radio" name="FeControlsStyle" class="FeControlsStyleBlack cg_view_option_radio_multiple_input_field" $FeControlsStyleBlack value="black">
                            </div>
                        </div>
                </div>
            </div>
</div>
 <div class='cg_view_options_row'>
            <div class='cg_view_option  cg_view_option_50_percent cg_border_top_right_none  cg_border_top_none EnableSwitchStyleGalleryButtonContainer'>
                <div class='cg_view_option_title'>
                    <p>Enable switch color style button<br><span class="cg_view_option_title_note">Will also switch style of opened image view</span></p>
                </div>
                <div class='cg_view_option_checkbox'>
                    <input type="checkbox" name="multiple-pics[cg_gallery][visual][EnableSwitchStyleGalleryButton]" checked="{$jsonOptions[$GalleryID]['visual']['EnableSwitchStyleGalleryButton']}" class="cg_shortcode_checkbox EnableSwitchStyleGalleryButton">
                </div>
            </div>
            <div class='cg_view_option cg_view_option_50_percent  cg_border_top_none cg_border_left_none SwitchStyleGalleryButtonOnlyTopControlsContainer'>
                <div class='cg_view_option_title cg_view_option_title_quarter'>
                    <p>Switch style only of top controls<br><span class="cg_view_option_title_note">Enable switch color style button first.<br>Opened image view style will not be switched if activated.</span></p>
                </div>
                <div class='cg_view_option_checkbox cg_view_option_title_quarter'>
                    <input type="checkbox" name="multiple-pics[cg_gallery][visual][SwitchStyleGalleryButtonOnlyTopControls]" checked="{$jsonOptions[$GalleryID]['visual']['SwitchStyleGalleryButtonOnlyTopControls']}" class="cg_shortcode_checkbox SwitchStyleGalleryButtonOnlyTopControls">
                </div>
            </div>
</div>
</div>

<div class='cg_view_options_row'>
    <div class='cg_view_option cg_view_option_50_percent cg_border_top_right_none GalleryUploadContainer'>
        <div class='cg_view_option_title'>
            <p>In gallery upload form button<br><span class="cg_view_option_title_note">Background, fields and font color are dependent from "Top controls color style" above</span></p>
        </div>
        <div class='cg_view_option_checkbox'>
HEREDOC;

            if ($isModernOptionsNew) {
                if ($GalleryUploadOnlyUser) {
                    $GalleryUpload = '';
                }
            }

if(!empty($jsonOptions[$GalleryID]['general']['ShowTextUntilAnImageAdded'])){
    $ShowTextUntilAnImageAdded = contest_gal1ery_convert_for_html_output_without_nl2br($jsonOptions[$GalleryID]['general']['ShowTextUntilAnImageAdded']);
}else{
    $ShowTextUntilAnImageAdded = '';
}

echo <<<HEREDOC

<input class='GalleryUpload' type='checkbox' name='GalleryUpload' $GalleryUpload >
        </div>
    </div>

    <div class='cg_view_option cg_view_option_50_percent cg_border_top_none'>
        <div class='cg_view_option_title cg_view_option_title_flex_flow_column'>
            <p>In gallery upload form text configuration</p>
            <a class="cg_no_outline_and_shadow_on_focus" href="#cgInGalleryUploadFormConfiguration"><p>Can be configured here...</p></a>
        </div>
    </div>


</div>

            <div class='cg_view_options_row cg_go_to_target' data-cg-go-to-target="ShowAlwaysContainer">
                <div class='cg_view_option cg_view_option_100_percent cg_border_top_none'>
                    <div class='cg_view_option_title'>
                        <p>Show constantly (without hovering)<br>vote, comments and image title in gallery view<br><span class="cg_view_option_title_note">You see it by hovering if not activated.<br>Image title can be configured in "Edit upload form" >>> "Show as title in gallery view".</span></p>
                    </div>
                    <div class='cg_view_option_checkbox'>
                     <input type="checkbox" name="ShowAlways" $ShowAlways>
                    </div>
                </div>
            </div>

            <div class='cg_view_options_row'>
                <div class='cg_view_option cg_view_option_full_width cg_border_top_none' id="wp-ShowTextUntilAnImageAddedGallery-wrap-Container">
                    <div class='cg_view_option_title'>
                        <p>This text is visible until first image appears in the gallery<br><span class="cg_view_option_title_note">This text is visible until first image is added, activated and so is visible in frontend.</span></p>
                    </div>
                    <div class='cg_view_option_html'>
                        <textarea class='cg-wp-editor-template' id='ShowTextUntilAnImageAddedGallery'  name='multiple-pics[cg_gallery][general][ShowTextUntilAnImageAdded]'>$ShowTextUntilAnImageAdded</textarea>
                    </div>
                </div>
            </div>

            <div class='cg_view_options_row cg_go_to_target RegUserGalleryOnlyContainer' data-cg-go-to-target="RegUserGalleryOnlyContainer">
                <div class='cg_view_option cg_view_option_100_percent cg_border_top_none $cgProFalse' >
                    <div class='cg_view_option_title'>
                        <p>Allow only registered users to see the gallery<br><span class="cg_view_option_title_note">User have to be registered and logged in to be able to see the gallery</span></p>
                    </div>
                    <div class='cg_view_option_checkbox'>
                        <input type="checkbox" name="RegUserGalleryOnly" class="RegUserGalleryOnly" $RegUserGalleryOnly>
                    </div>
                </div>
            </div>
            
            <div class='cg_view_options_row'>
                <div class='cg_view_option cg_view_option_full_width cg_border_top_none $cgProFalse RegUserGalleryOnlyTextContainer' id="wp-RegUserGalleryOnlyText-wrap-Container">
                    <div class='cg_view_option_title'>
                        <p>Show text instead of gallery</p>
                    </div>
                    <div class='cg_view_option_html'>
                        <textarea class='cg-wp-editor-template' id='RegUserGalleryOnlyText'  name='RegUserGalleryOnlyText'>$RegUserGalleryOnlyText</textarea>
                    </div>
                </div>
            </div>

</div>

HEREDOC;


$showSliderViewOption = false;
$showSliderViewOptionSet = false;

if (!in_array("SliderLookOrder", $order)) {
    $showSliderViewOption = true;
}

$showBlogViewOption = false;
$showBlogViewOptionSet = false;

if (!in_array("BlogLookOrder", $order)) {
    $showBlogViewOption = true;
}

echo <<<HEREDOC


<div class='cg_options_sortable'>

<p class='cg_options_sortable_title'>View options and order</p>

HEREDOC;

// since version 15.0.0 $i = -1 so right order will be shown because row view is deprecated
$i = -1;

foreach ($order as $key => $value) {

    $i++;

    if ($value == "BlogLookOrder" or ($showBlogViewOption == true && $showBlogViewOptionSet == false)) {

        $showSliderViewOptionSet = true;

echo <<<HEREDOC

        <div class='cg_options_sortableContainer'>
            <div class='cg_options_sortableDiv'>
             <div class="cg_options_order">$i.</div>
              <div class="cg_options_order_change_order cg_move_view_to_bottom"><i></i></div>
               <div class="cg_options_order_change_order cg_move_view_to_top"><i></i></div>
                <div class='cg_view_options_row'>
                    <div class='cg_view_option cg_view_option_100_percent BlogLookContainer'>
                        <div class='cg_view_option_title'>
                                <input type="hidden" name="order[]" value="b" >
                                <p>Activate <u>Blog View</u></p>
                         </div>
                         <div  class='cg_view_option_checkbox'>
                            <input type="checkbox" name="BlogLook" class="BlogLook" $BlogLook>
                         </div>
                    </div>
                </div>
            </div>
        </div>
        
HEREDOC;

    }

    if ($value == "SliderLookOrder" or ($showSliderViewOption == true && $showSliderViewOptionSet == false)) {

        $showSliderViewOptionSet = true;

        echo <<<HEREDOC

        <div class='cg_options_sortableContainer'>
            <div class='cg_options_sortableDiv'>
            <div class="cg_options_order">$i.</div>
            <div class="cg_options_order_change_order cg_move_view_to_bottom"><i></i></div>
                <div class="cg_options_order_change_order cg_move_view_to_top"><i></i></div>
                <div class='cg_view_options_row'>
                    <div class='cg_view_option cg_border_right_none cg_view_option_50_percent SliderLookContainer'>
                        <div class='cg_view_option_title'>
                                <input type="hidden" name="order[]" value="s" >
                                <p>Activate <u>Slider View</u></p>
                         </div>
                         <div  class='cg_view_option_checkbox'>
                            <input type="checkbox" name="SliderLook" class="SliderLook" $SliderLook>
                         </div>
                    </div>
                    <div class='cg_view_option cg_view_option_50_percent SliderThumbNavContainer'>
                        <div class='cg_view_option_title'>
                                <p>Enable thumbnail navigation</p>
                         </div>
                         <div  class='cg_view_option_checkbox'>
                            <input type="checkbox" name="SliderThumbNav" class="SliderThumbNav" $SliderThumbNav >
                         </div>
                    </div>
                </div>
        </div>
    </div>
    
HEREDOC;

    }

    if ($value == "ThumbLookOrder") {

        echo <<<HEREDOC

        <div class='cg_options_sortableContainer'>
            <div class='cg_options_sortableDiv'>
            <div class="cg_options_order">$i.</div>
            <div class="cg_options_order_change_order cg_move_view_to_bottom"><i></i></div>
                <div class="cg_options_order_change_order cg_move_view_to_top"><i></i></div>
                <div class='cg_view_options_row'>
                    <div class='cg_view_option cg_border_right_none ThumbLookContainer'>
                        <div class='cg_view_option_title'>
                                <input type="hidden" name="order[]" value="t" >
                                <p>Activate <u>Thumb View</u></p>
                         </div>
                         <div  class='cg_view_option_checkbox'>
                            <input type="checkbox" name="ThumbLook" class="ThumbLook" $ThumbLook>
                         </div>
                    </div>
                    <div class='cg_view_option cg_border_right_none WidthThumbContainer'>
                        <div class='cg_view_option_title'>
                                <p>Width thumbs (px)</p>
                         </div>
                         <div  class='cg_view_option_input'>
                            <input type="text" maxlength="3" name="WidthThumb" class="WidthThumb" value="$WidthThumb" >
                         </div>
                    </div>
                    <div class='cg_view_option HeightThumbContainer'>
                        <div class='cg_view_option_title'>
                                <p>Height thumbs (px)</p>
                         </div>
                         <div  class='cg_view_option_input'>
                            <input type="text" maxlength="3" name="HeightThumb" class="HeightThumb" value="$HeightThumb" >
                         </div>
                    </div>
                </div>
                <div class='cg_view_options_row'>
                    <div class='cg_view_option cg_view_option_50_percent cg_border_top_right_none DistancePicsContainer'>
                        <div class='cg_view_option_title'>
                                <p>Distance between thumbs horizontal (px)</p>
                         </div>
                         <div  class='cg_view_option_input'>
                            <input type="text" maxlength="2" name="DistancePics" class="DistancePics" value="$DistancePics">
                         </div>
                    </div>
                    <div class='cg_view_option cg_view_option_50_percent cg_border_top_none DistancePicsVContainer'>
                        <div class='cg_view_option_title'>
                                <p>Distance between thumbs vertical (px)</p>
                         </div>
                         <div  class='cg_view_option_input'>
                            <input type="text" maxlength="2" name="DistancePicsV" class="DistancePicsV" value="$DistancePicsV">
                         </div>
                    </div>
                </div>
        </div>
    </div>

HEREDOC;
    }

    if ($value == "HeightLookOrder") {

echo <<<HEREDOC

        <div class='cg_options_sortableContainer'>
            <div class='cg_options_sortableDiv'>
            <div class="cg_options_order">$i.</div>
            <div class="cg_options_order_change_order cg_move_view_to_bottom"><i></i></div>
                <div class="cg_options_order_change_order cg_move_view_to_top"><i></i></div>
                <div class='cg_view_options_row'>
                    <div class='cg_view_option cg_border_right_none cg_view_option_50_percent HeightLookContainer'>
                        <div class='cg_view_option_title'>
                                <input type="hidden" name="order[]" value="h" >
                                <p>Activate <u>Height View</u></p>
                         </div>
                         <div  class='cg_view_option_checkbox'>
                            <input type="checkbox" name="HeightLook" class="HeightLook" $HeightLook>
                         </div>
                    </div>
                    <div class='cg_view_option cg_view_option_50_percent HeightLookHeightContainer'>
                        <div class='cg_view_option_title'>
                                <p>Height of pics in a row (px)</p>
                         </div>
                         <div  class='cg_view_option_input'>
                            <input type="text" maxlength="3" name="HeightLookHeight" class="HeightLookHeight" value="$HeightLookHeight" >
                         </div>
                    </div>
                </div>
                <div class='cg_view_options_row'>
                    <div class='cg_view_option cg_view_option_50_percent cg_border_top_right_none HeightViewSpaceWidthContainer'>
                        <div class='cg_view_option_title'>
                                <p>Horizontal distance between images (px)</p>
                         </div>
                         <div  class='cg_view_option_input'>
                            <input type="text" maxlength="2" name="HeightViewSpaceWidth" class="HeightViewSpaceWidth" value="$HeightViewSpaceWidth">
                         </div>
                    </div>
                    <div class='cg_view_option cg_view_option_50_percent cg_border_top_none HeightViewSpaceHeightContainer'>
                        <div class='cg_view_option_title'>
                                <p>Vertical distance between images (px)</p>
                         </div>
                         <div  class='cg_view_option_input'>
                            <input type="text" maxlength="2" name="HeightViewSpaceHeight" class="HeightViewSpaceHeight" value="$HeightViewSpaceHeight">
                         </div>
                    </div>
                </div>
        </div>
    </div>
    
HEREDOC;

    }


    if ($value == "RowLookOrder") {

        $rowViewDeprecatedText = '';
        $rowViewDeprecatedDisabled = '';

        if(intval($galleryDbVersion)<15){
            $rowViewDeprecatedText = '<br><span class="cg_color_red">NOTE:</span> since plugin version 15.0.0<br>"Row View" is deprecated<br>can\'t fulfill mobile requirements<br>if "Row View" was activated before<br>"Height View" will be activated instead';
            $rowViewDeprecatedDisabled = 'cg_disabled';
        }else{
            if(intval($galleryDbVersion)>=15){
                continue;
            }
        }

        echo <<<HEREDOC

        <div class='cg_options_sortableContainer'>
            <div class='cg_options_sortableDiv'>
                <div class="cg_options_order">$i.</div>
                <div class="cg_options_order_change_order cg_move_view_to_bottom"><i></i></div>
                <div class="cg_options_order_change_order cg_move_view_to_top"><i></i></div>
                <div class='cg_view_options_row'>
                    <div class='cg_view_option cg_border_right_none cg_view_option_50_percent RowLookContainer $rowViewDeprecatedDisabled'>
                        <div class='cg_view_option_title'>
                                <input type="hidden" name="order[]" value="r" >
                                <p>Activate <u>Row View</u><br><span class="cg_font_weight_normal">(Same amount of images in each row)$rowViewDeprecatedText</span>
                                </p>
                         </div>
                         <div  class='cg_view_option_checkbox'>
                            <input type="checkbox" name="RowLook" class="RowLook" $RowLook>
                         </div>
                    </div>
                    <div class='cg_view_option cg_view_option_50_percent PicsInRowContainer'>
                        <div class='cg_view_option_title'>
                                <p>Number of pics in a row</p>
                         </div>
                         <div  class='cg_view_option_input'>
                            <input type="text" maxlength="2" name="PicsInRow" class="PicsInRow" value="$PicsInRow" >
                         </div>
                    </div>
                </div>
                <div class='cg_view_options_row'>
                    <div class='cg_view_option cg_view_option_50_percent cg_border_top_right_none RowViewSpaceWidthContainer'>
                        <div class='cg_view_option_title'>
                                <p>Horizontal distance between images (px)</p>
                         </div>
                         <div  class='cg_view_option_input'>
                            <input type="text" maxlength="2" name="RowViewSpaceWidth" class="RowViewSpaceWidth" value="$RowViewSpaceWidth">
                         </div>
                    </div>
                    <div class='cg_view_option cg_view_option_50_percent cg_border_top_none RowViewSpaceHeightContainer'>
                        <div class='cg_view_option_title'>
                                <p>Vertical distance between images (px)</p>
                         </div>
                         <div  class='cg_view_option_input'>
                            <input type="text" maxlength="2" name="RowViewSpaceHeight" class="RowViewSpaceHeight" value="$RowViewSpaceHeight">
                         </div>
                    </div>
                </div>
        </div>
    </div>
HEREDOC;

    }

}

echo <<<HEREDOC

</div>
</div>

HEREDOC;
