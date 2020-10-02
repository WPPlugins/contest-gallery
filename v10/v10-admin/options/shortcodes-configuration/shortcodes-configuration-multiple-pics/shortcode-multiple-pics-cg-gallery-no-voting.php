<?php

if(!empty($jsonOptions[$galeryNR.'-nv']['visual']['AllowSortOptions'])){
    $AllowSortOptionsArrayCgGalleryNoVoting = explode(',',$jsonOptions[$galeryNR.'-nv']['visual']['AllowSortOptions']);
}else{
    $AllowSortOptionsArrayCgGalleryNoVoting = array();
}

//	echo '<input type="hidden" name="order[]" value="t" >';
echo '<div class="cg_view cgMultiplePicsOptions cg_short_code_multiple_pics_configuration_cg_gallery_no_voting_container cg_short_code_multiple_pics_configuration_container cg_hide cgViewHelper1">';

echo '<p style="text-align: center;font-size: 14px;margin-bottom: 15px;margin-top:0;"><b>Note:</b> Sort by voting and preselect by voting is not possible and not visible for cg_gallery_no_voting shortcode</p>';

echo "<table>";
echo "<tr>";
echo "<td>";
echo '<p>Number of images per screen (Pagination):</p>';
echo "</td>";
echo "<td>";
echo '<input type="text" name="multiple-pics[cg_gallery_no_voting][general][PicsPerSite]" class="PicsPerSite" maxlength="3" value="'.$jsonOptions[$GalleryID.'-nv']['general']['PicsPerSite'].'"><br/>';
echo "</td>";
echo "</tr>";

echo "<tr>";
echo "<td>";
echo '<p>Enable full window button:</p>';
echo "</td>";
echo "<td style='padding-left:0;'>";
echo '<input type="checkbox" name="multiple-pics[cg_gallery_no_voting][general][FullSizeGallery]" class="cg_shortcode_checkbox FullSizeGallery" checked="' . $jsonOptions[$GalleryID.'-nv']['general']['FullSizeGallery'] . '"><br/>';
echo "</td>";
echo "</tr>";

echo "<tr>";
echo "<td>";
//echo '<p>Enable full screen button:<br><strong>(Will appear when joining full window.<br>In gallery upload form will be always<br>opened in full window because image upload<br>is not supported in full screen by browsers.)</strong></p>';
echo '<p>Enable full screen button:<br><strong>(Will appear when joining full window)</strong></p>';
echo "</td>";
echo "<td style='padding-left:0px;'>";
echo '<input type="checkbox" name="multiple-pics[cg_gallery_no_voting][general][FullSize]" class="cg_shortcode_checkbox FullSize" checked="' . $jsonOptions[$GalleryID.'-nv']['general']['FullSize'] . '"><br/>';
echo "</td>";
echo "</tr>";

echo "<tr>";
echo "<td>";
echo '<p>Allow search for images:<br/>(Search by fields content, categories,<br>picture name or EXIF data (if available).</p>';
echo "</td>";
echo "<td>";
echo '<input type="checkbox" name="multiple-pics[cg_gallery_no_voting][pro][Search]" class="cg_shortcode_checkbox Search" checked="' . $jsonOptions[$GalleryID.'-nv']['pro']['Search'] . '"><br/>';
echo "</td>";
echo "</tr>";
echo "<tr>";
echo "<td>";
echo '<p>Allow sort:<br/><strong>(Order by rating is not available if <br>"Show only user votes" or <br>"Hide voting until user vote" is activated)</strong></p>';
echo "</td>";
echo "<td>";
echo '<input type="checkbox" name="multiple-pics[cg_gallery_no_voting][general][AllowSort]" class="cg_shortcode_checkbox AllowSort" checked="' . $jsonOptions[$GalleryID.'-nv']['general']['AllowSort'] . '"><br/>';
echo "</td>";
echo "</tr>";

echo "<tr>";
echo "<td>";
echo '<p>Allow sort options:<br><span class="cgAllowSortDependsOnMessage cg_hide">(Allow sort has to be activated)</span></p>';
echo "</td>";
echo "<td>";

$cgDateDescSortCheck = (in_array('date-desc',$AllowSortOptionsArrayCgGalleryNoVoting)) ? '' : 'cg_unchecked';
$cgDateAscSortCheck = (in_array('date-asc',$AllowSortOptionsArrayCgGalleryNoVoting)) ? '' : 'cg_unchecked';
$cgRateDescSortCheck = (in_array('rate-desc',$AllowSortOptionsArrayCgGalleryNoVoting)) ? '' : 'cg_unchecked';
$cgRateAscSortCheck = (in_array('rate-asc',$AllowSortOptionsArrayCgGalleryNoVoting)) ? '' : 'cg_unchecked';
$cgRateDescAverageSortCheck = (in_array('rate-average-desc',$AllowSortOptionsArrayCgGalleryNoVoting)) ? '' : 'cg_unchecked';
$cgRateAscAverageSortCheck = (in_array('rate-average-asc',$AllowSortOptionsArrayCgGalleryNoVoting)) ? '' : 'cg_unchecked';
$cgCommentDescSortCheck = (in_array('comment-desc',$AllowSortOptionsArrayCgGalleryNoVoting)) ? '' : 'cg_unchecked';
$cgCommentAscSortCheck = (in_array('comment-asc',$AllowSortOptionsArrayCgGalleryNoVoting)) ? '' : 'cg_unchecked';
$cgRandomSortCheck = (in_array('random',$AllowSortOptionsArrayCgGalleryNoVoting)) ? '' : 'cg_unchecked';

echo "<input type='hidden' name='multiple-pics[cg_gallery_no_voting][visual][AllowSortOptionsArray][]' value='date-desc' class='cg-allow-sort-input' />";
echo "<input type='hidden' name='multiple-pics[cg_gallery_no_voting][visual][AllowSortOptionsArray][]' value='date-asc' class='cg-allow-sort-input' />";
echo "<input type='hidden' name='multiple-pics[cg_gallery_no_voting][visual][AllowSortOptionsArray][]' value='rate-desc' class='cg-allow-sort-input' />";
echo "<input type='hidden' name='multiple-pics[cg_gallery_no_voting][visual][AllowSortOptionsArray][]' value='rate-asc' class='cg-allow-sort-input' />";
echo "<input type='hidden' name='multiple-pics[cg_gallery_no_voting][visual][AllowSortOptionsArray][]' value='rate-average-desc' class='cg-allow-sort-input' />";
echo "<input type='hidden' name='multiple-pics[cg_gallery_no_voting][visual][AllowSortOptionsArray][]' value='rate-average-asc' class='cg-allow-sort-input' />";
echo "<input type='hidden' name='multiple-pics[cg_gallery_no_voting][visual][AllowSortOptionsArray][]' value='comment-desc' class='cg-allow-sort-input' />";
echo "<input type='hidden' name='multiple-pics[cg_gallery_no_voting][visual][AllowSortOptionsArray][]' value='comment-asc' class='cg-allow-sort-input' />";
echo "<input type='hidden' name='multiple-pics[cg_gallery_no_voting][visual][AllowSortOptionsArray][]' value='random' class='cg-allow-sort-input' />";

echo '<div class="cgAllowSortOptionsContainer">
<label class="cg-allow-sort-option '.$cgDateDescSortCheck.'" data-cg-target="date-desc"><span class="cg-allow-sort-option-cat">Date desc</span><span class="cg-allow-sort-option-icon"></span></label>
<label class="cg-allow-sort-option '.$cgDateAscSortCheck.'" data-cg-target="date-asc"><span class="cg-allow-sort-option-cat">Date asc</span><span class="cg-allow-sort-option-icon"></span></label>
<label class="cg-allow-sort-option '.$cgCommentDescSortCheck.'" data-cg-target="comment-desc"><span class="cg-allow-sort-option-cat">Comments desc</span><span class="cg-allow-sort-option-icon"></span></label>
<label class="cg-allow-sort-option '.$cgCommentAscSortCheck.'" data-cg-target="comment-asc"><span class="cg-allow-sort-option-cat">Comments asc</span><span class="cg-allow-sort-option-icon"></span></label>
<label class="cg-allow-sort-option '.$cgRandomSortCheck.'" data-cg-target="random"><span class="cg-allow-sort-option-cat">Random</span><span class="cg-allow-sort-option-icon"></span></label>
</div>';
/*
<label class="cg-allow-sort-option '.$cgRateDescSortCheck.'" data-cg-target="rate-desc"><span class="cg-allow-sort-option-cat">Rating desc</span><span class="cg-allow-sort-option-icon"></span></label>
<label class="cg-allow-sort-option '.$cgRateAscSortCheck.'" data-cg-target="rate-asc"><span class="cg-allow-sort-option-cat">Rating asc</span><span class="cg-allow-sort-option-icon"></span></label>
<label class="cg-allow-sort-option '.$cgRateDescAverageSortCheck.'" data-cg-target="rate-average-desc"><span class="cg-allow-sort-option-cat">Rating average desc</span><span class="cg-allow-sort-option-icon"></span></label>
<label class="cg-allow-sort-option '.$cgRateAscAverageSortCheck.'" data-cg-target="rate-average-asc"><span class="cg-allow-sort-option-cat">Rating average asc</span><span class="cg-allow-sort-option-icon"></span></label>*/

echo "</td>";
echo "</tr>";

echo "<tr>";
echo "<td>";
echo '<p>Preselect order when page loads:<br><span class="cgPreselectSortMessage">(Random sort has to be deactivated)</span></p>';
echo "</td>";
echo "<td>";
echo "<select name='multiple-pics[cg_gallery_no_voting][pro][PreselectSort]' class='PreselectSort'>";

$PreselectSort_date_descend_selected = ($jsonOptions[$GalleryID.'-nv']['pro']['PreselectSort']=='date_descend') ? 'selected' : '';
$PreselectSort_date_ascend_selected = ($jsonOptions[$GalleryID.'-nv']['pro']['PreselectSort']=='date_ascend') ? 'selected' : '';
$PreselectSort_rating_descend_selected = ($jsonOptions[$GalleryID.'-nv']['pro']['PreselectSort']=='rating_descend') ? 'selected' : '';
$PreselectSort_rating_ascend_selected = ($jsonOptions[$GalleryID.'-nv']['pro']['PreselectSort']=='rating_ascend') ? 'selected' : '';
$PreselectSort_rating_descend_average_selected = ($jsonOptions[$GalleryID.'-nv']['pro']['PreselectSort']=='rating_descend_average') ? 'selected' : '';
$PreselectSort_rating_ascend_average_selected = ($jsonOptions[$GalleryID.'-nv']['pro']['PreselectSort']=='rating_ascend_average') ? 'selected' : '';
$PreselectSort_comments_descend_selected = ($jsonOptions[$GalleryID.'-nv']['pro']['PreselectSort']=='comments_descend') ? 'selected' : '';
$PreselectSort_comments_ascend_selected = ($jsonOptions[$GalleryID.'-nv']['pro']['PreselectSort']=='comments_ascend') ? 'selected' : '';

echo "<option value='date_descend' $PreselectSort_date_descend_selected>Date descending</option>";
echo "<option value='date_ascend' $PreselectSort_date_ascend_selected>Date ascending</option>";
//echo "<option value='rating_descend' $PreselectSort_rating_descend_selected>Rating descending</option>";
//echo "<option value='rating_ascend' $PreselectSort_rating_ascend_selected>Rating ascending</option>";
//echo "<option value='rating_descend_average' $PreselectSort_rating_descend_average_selected>Rating average descending</option>";
//echo "<option value='rating_ascend_average' $PreselectSort_rating_ascend_average_selected>Rating average ascending</option>";
echo "<option value='comments_descend' $PreselectSort_comments_descend_selected>Comments descending</option>";
echo "<option value='comments_ascend' $PreselectSort_comments_ascend_selected>Comments ascending</option>";
echo "</select>";
echo "<select name='multiple-pics[cg_gallery_no_voting][pro][PreselectSort]' class='PreselectSort'>";

$PreselectSort_date_descend_selected = ($jsonOptions[$GalleryID.'-nv']['pro']['PreselectSort']=='date_descend') ? 'selected' : '';
$PreselectSort_date_ascend_selected = ($jsonOptions[$GalleryID.'-nv']['pro']['PreselectSort']=='date_ascend') ? 'selected' : '';
$PreselectSort_rating_descend_selected = ($jsonOptions[$GalleryID.'-nv']['pro']['PreselectSort']=='rating_descend') ? 'selected' : '';
$PreselectSort_rating_ascend_selected = ($jsonOptions[$GalleryID.'-nv']['pro']['PreselectSort']=='rating_ascend') ? 'selected' : '';
$PreselectSort_rating_descend_average_selected = ($jsonOptions[$GalleryID.'-nv']['pro']['PreselectSort']=='rating_descend_average') ? 'selected' : '';
$PreselectSort_rating_ascend_average_selected = ($jsonOptions[$GalleryID.'-nv']['pro']['PreselectSort']=='rating_ascend_average') ? 'selected' : '';
$PreselectSort_comments_descend_selected = ($jsonOptions[$GalleryID.'-nv']['pro']['PreselectSort']=='comments_descend') ? 'selected' : '';
$PreselectSort_comments_ascend_selected = ($jsonOptions[$GalleryID.'-nv']['pro']['PreselectSort']=='comments_ascend') ? 'selected' : '';

echo "<option value='date_descend' $PreselectSort_date_descend_selected>Date descending</option>";
echo "<option value='date_ascend' $PreselectSort_date_ascend_selected>Date ascending</option>";
//echo "<option value='rating_descend' $PreselectSort_rating_descend_selected>Rating descending</option>";
//echo "<option value='rating_ascend' $PreselectSort_rating_ascend_selected>Rating ascending</option>";
//echo "<option value='rating_descend_average' $PreselectSort_rating_descend_average_selected>Rating average descending</option>";
//echo "<option value='rating_ascend_average' $PreselectSort_rating_ascend_average_selected>Rating average ascending</option>";
echo "<option value='comments_descend' $PreselectSort_comments_descend_selected>Comments descending</option>";
echo "<option value='comments_ascend' $PreselectSort_comments_ascend_selected>Comments ascending</option>";
echo "</select>";
echo "</td>";
echo "</tr>";
echo "<tr>";
echo "<td>";
echo '<p>Random sort:<br>(Each page load)</p>';
echo "</td>";
echo "<td>";
echo '<input type="checkbox" name="multiple-pics[cg_gallery_no_voting][general][RandomSort]" class="cg_shortcode_checkbox RandomSort" checked="' . $jsonOptions[$GalleryID.'-nv']['general']['RandomSort'] . '"><br/>';
echo "</td>";
echo "</tr>";
echo "<tr>";
echo '<td style="padding-bottom: 15px;">';

echo '<p>Random sort button:</p>';
echo "</td>";
echo '<td style="padding-bottom: 15px;">';

echo '<input type="checkbox" name="multiple-pics[cg_gallery_no_voting][general][RandomSortButton]" class="cg_shortcode_checkbox RandomSortButton" checked="' . $jsonOptions[$GalleryID.'-nv']['general']['RandomSortButton'] . '"><br/>';
echo "</td>";
echo "</tr>";
echo "<tr>";
echo "<td>";
echo '<p style="margin:0;">Bright color sites top controls style:<br>(Spinning loader color is also included)</p>';
echo "</td>";
echo "<td>";
if(empty($jsonOptions[$GalleryID.'-nv'])){
    $FeControlsStyleWhiteChecked = 'checked';
}else{
    $FeControlsStyleWhiteChecked = ($jsonOptions[$GalleryID.'-nv']['visual']['FeControlsStyle']=='white') ? 'checked' : '';
}
echo '<input type="radio" name="multiple-pics[cg_gallery_no_voting][visual][FeControlsStyle]" class="FeControlsStyleWhite" ' . $FeControlsStyleWhiteChecked . ' value="white" /><br/>';
echo "</td>";
echo "</tr>";
echo "<tr>";
echo "<td>";
echo '<p style="margin:0;">Dark color sites top controls style:<br>(Spinning loader color is also included)</p>';
echo "</td>";
echo "<td>";
if(empty($jsonOptions[$GalleryID.'-nv'])){
    $FeControlsStyleBlackChecked = '';
}else{
    $FeControlsStyleBlackChecked = ($jsonOptions[$GalleryID.'-nv']['visual']['FeControlsStyle']=='black') ? 'checked' : '0';
}
echo '<input type="radio" name="multiple-pics[cg_gallery_no_voting][visual][FeControlsStyle]" class="FeControlsStyleBlack" ' . $FeControlsStyleBlackChecked . ' value="black" /><br/>';
echo "</td>";
echo "</tr>";

echo "<tr>";
echo "<td>";
echo '<a class="cg_go_to_image_view_background_style" href="#cgGoToImageViewBackgroundStyle"><p style="margin:0;"><b>NEW!</b> Opened image background color<br>can be configured here</p></a>';
echo "</td>";
echo "<td>";
echo "</td>";
echo "</tr>";
echo "<tr class='cgInGalleryUploadFormButton'>";
echo "<td>";
echo '<p>In gallery upload form button:</p>';
echo "</td>";
echo "<td>";
if($isModernOptionsNew){
    $jsonOptions[$GalleryID.'-nv']['pro']['GalleryUpload'] = 0;
}
echo "<input class='cg_shortcode_checkbox GalleryUpload' type='checkbox' name='multiple-pics[cg_gallery_no_voting][pro][GalleryUpload]' checked=\"" . $jsonOptions[$GalleryID.'-nv']['pro']['GalleryUpload'] . "\" >";
echo "</td>";
echo "</tr>";
echo "<tr>";
echo "<td>";
echo '<p>In gallery upload form text configuration:</p>';
echo "</td>";
echo "<td>";
echo '<a class="cg_no_outline_and_shadow_on_focus" href="#cgInGalleryUploadFormConfiguration"><p>Can be configured here...</p></a>';
echo "</td>";
echo "</tr>";
echo "</table>";
echo "<br>";
echo "<hr>";
echo "<br>";


echo "<div class='cg_options_sortable'>";

//print_r($order);

$showSliderViewOption = false;
$showSliderViewOptionSet = false;

if(!in_array("SliderLookOrder",$order)){
    $showSliderViewOption = true;
}

$i = 0;

if(!empty($jsonOptions[$GalleryID.'-nv']['general']['ThumbLookOrder'])){
    $order = array();
    $order[$jsonOptions[$GalleryID.'-nv']['general']['ThumbLookOrder']] = 'ThumbLookOrder';
    $order[$jsonOptions[$GalleryID.'-nv']['general']['SliderLookOrder']] = 'SliderLookOrder';
    $order[$jsonOptions[$GalleryID.'-nv']['general']['HeightLookOrder']] = 'HeightLookOrder';
    $order[$jsonOptions[$GalleryID.'-nv']['general']['RowLookOrder']] = 'RowLookOrder';
    ksort($order);
}else{
    $order = $order;
}

foreach($order as $key => $value){

    $i++;

    if($value=="SliderLookOrder" or $showSliderViewOption==true && $showSliderViewOptionSet==false){

        $showSliderViewOptionSet = true;

        // 1 = Height, 2 = Thumb, 3 = Row
        if($jsonOptions[$GalleryID.'-nv']['general']['SliderLook'] ==2){$InfiniteScrollThumb="checked";}
        else{$InfiniteScrollThumb="";}

        echo "<div class='cg_options_sortableContainer'>";
        echo '<input type="hidden" name="multiple-pics[cg_gallery_no_voting][general][order][]" value="s" >';
        echo "<table>";
        echo "<tr><td>";
        //echo '<input type="text" hidden name="id" value="' . $id . '" method="post" >';
        echo '<p><strong>Slider view</strong></p>';
        echo "</td>";
        echo "<td class='cg_options_sortableDiv'>";
        if($key==1 or $key==2){ $cgHideClass = '';}
        else{$cgHideClass = ' cg_hide';}
        $cgHideClass = '';

        echo '<div class="cg_options_order"><u>'.$i.'. Order</u></div><div class="cg_options_order_change_order cg_move_view_to_bottom'.$cgHideClass.'"><i></i></div>';
        if($key==2 or $key==3){$cgHideClass = '';}
        else{$cgHideClass = ' cg_hide';}
        $cgHideClass = '';
        echo '<div class="cg_options_order_change_order cg_move_view_to_top'.$cgHideClass.'"><i></i></div>';
        echo "</td>";
        echo "</tr>";
        echo "<tr>";
        echo "<td>";
        echo '<p>Activate Slider View:</p>';
        echo "</td>";
        echo "<td>";
        echo '<input type="checkbox" name="multiple-pics[cg_gallery_no_voting][general][SliderLook]" class="cg_shortcode_checkbox SliderLook" checked="' . $jsonOptions[$GalleryID.'-nv']['general']['SliderLook']  . '"><br/>';
        echo "</td>";
        echo "</tr>";


        echo "</table>";
        echo "<br>";
        echo "<hr>";
        echo "<br>";
        echo "</div>";

    }

    if($value=="ThumbLookOrder"){

        // 1 = Height, 2 = Thumb, 3 = Row
        if($InfiniteScroll==2){$InfiniteScrollThumb="checked";}
        else{$InfiniteScrollThumb="";}

        echo "<div class='cg_options_sortableContainer'>";
        echo '<input type="hidden" name="multiple-pics[cg_gallery_no_voting][general][order][]" value="t" >';
        echo "<table>";
        echo "<tr><td>";
        //echo '<input type="text" hidden name="id" value="' . $id . '" method="post" >';
        echo '<p><b>Gallery Thumb View</b></p>';
        echo "</td>";
        echo "<td class='cg_options_sortableDiv'>";
        if($key==1 or $key==2){ $cgHideClass = '';}
        else{$cgHideClass = ' cg_hide';}
        $cgHideClass = '';

        echo '<div class="cg_options_order"><u>'.$i.'. Order</u></div><div class="cg_options_order_change_order cg_move_view_to_bottom'.$cgHideClass.'"><i></i></div>';
        if($key==2 or $key==3){$cgHideClass = '';}
        else{$cgHideClass = ' cg_hide';}
        $cgHideClass = '';
        echo '<div class="cg_options_order_change_order cg_move_view_to_top'.$cgHideClass.'"><i></i></div>';
        echo "</td>";
        echo "</tr>";
        echo "<tr>";
        echo "<td>";
        echo '<p>Activate Thumb View:</p>';
        echo "</td>";
        echo "<td>";
        echo '<input type="checkbox" name="multiple-pics[cg_gallery_no_voting][general][ThumbLook]" class="cg_shortcode_checkbox ThumbLook" checked="' .  $jsonOptions[$GalleryID.'-nv']['general']['ThumbLook']  . '"><br/>';
        echo "</td>";
        echo "</tr>";
        echo "<tr>";
        echo "<td>";
        echo '<p>Width thumbs (px):</p>';
        echo "</td>";
        echo "<td>";
        echo '<input type="text" name="multiple-pics[cg_gallery_no_voting][general][WidthThumb]" class="WidthThumb" maxlength="3" value="'. $jsonOptions[$GalleryID.'-nv']['general']['WidthThumb'].'"><br/>';
        echo "</td>";
        echo "</tr>";
        echo "<tr>";
        echo "<td>";
        echo '<p>Height thumbs (px):</p>';
        echo "</td>";
        echo "<td>";
        echo '<input type="text" name="multiple-pics[cg_gallery_no_voting][general][HeightThumb]" class="HeightThumb" maxlength="3" value="'. $jsonOptions[$GalleryID.'-nv']['general']['HeightThumb'].'"><br/>';
        echo "</td>";
        echo "</tr>";
        echo "<tr>";
        echo "<td>";
        echo '<p>Distance between thumbs horizontal (px):</p>';
        echo "</td>";
        echo "<td>";
        echo '<input type="text" name="multiple-pics[cg_gallery_no_voting][general][DistancePics]" class="DistancePics" maxlength="2" value="'. $jsonOptions[$GalleryID.'-nv']['general']['DistancePics'].'"><br/>';
        echo "</td>";
        echo "</tr>";
        echo "<tr>";
        echo "<td >";
        echo '<p>Distance between thumbs vertical (px):</p>';
        echo "</td>";
        echo "<td>";
        echo '<input type="text" name="multiple-pics[cg_gallery_no_voting][general][DistancePicsV]" class="DistancePicsV" maxlength="2"  value="'. $jsonOptions[$GalleryID.'-nv']['general']['DistancePicsV'].'"><br/>';
        echo "</td>";
        echo "</tr>";

        echo "</table>";
        echo "<br>";
        echo "<hr>";
        echo "<br>";
        echo "</div>";

    }

    if($value=="HeightLookOrder"){

        // 1 = Height, 2 = Thumb, 3 = Row
        if($InfiniteScroll==1){$InfiniteScrollHeight="checked";}
        else{$InfiniteScrollHeight="";}

        echo "<div class='cg_options_sortableContainer'>";
        echo '<input type="hidden" name="multiple-pics[cg_gallery_no_voting][general][order][]" value="h" >';
        echo "<table>";
        echo "<tr><td>";
        echo '<p><b>Gallery Height View:</b></p>';
        echo "</td>";
        echo "<td class='cg_options_sortableDiv'>";
        if($key==1 or $key==2){ $cgHideClass = '';}
        else{$cgHideClass = ' cg_hide';}
        $cgHideClass = '';

        echo '<div class="cg_options_order"><u>'.$i.'. Order</u></div><div class="cg_options_order_change_order cg_move_view_to_bottom'.$cgHideClass.'"><i></i></div>';
        if($key==2 or $key==3){$cgHideClass = '';}
        else{$cgHideClass = ' cg_hide';}
        $cgHideClass = '';
        echo '<div class="cg_options_order_change_order cg_move_view_to_top'.$cgHideClass.'"><i></i></div>';
        echo "</td>";
        echo "</tr>";
        echo "<tr>";
        echo "<td>";
        echo '<p>Activate Height View:</p>';
        echo "</td>";
        echo "<td>";
        echo '<input type="checkbox" class="cg_shortcode_checkbox HeightLook" name="multiple-pics[cg_gallery_no_voting][general][HeightLook]" checked="' .  $jsonOptions[$GalleryID.'-nv']['general']['HeightLook']  . '"><br/>';
        echo "</td>";
        echo "</tr>";
        echo "<tr>";
        echo "<td>";
        echo '<p>Height of pics in a row (px):</p>';
        echo "</td>";
        echo "<td>";
        echo '<input type="text" maxlength="3" name="multiple-pics[cg_gallery_no_voting][general][HeightLookHeight]" class="HeightLookHeight" value="'. $jsonOptions[$GalleryID.'-nv']['general']['HeightLookHeight'].'" maxlength="3"><br/>';
        echo "</td>";
        echo "</tr>";

        echo "<tr>";
        echo "<td>";
        echo '<p>Horizontal distance between images (px):</p>';
        echo "</td>";
        echo "<td>";
        echo '<input type="text" name="multiple-pics[cg_gallery_no_voting][visual][HeightViewSpaceWidth]" class="HeightViewSpaceWidth" maxlength="2" value="'. $jsonOptions[$GalleryID.'-nv']['visual']['HeightViewSpaceWidth'].'"><br/>';
        echo "</td>";
        echo "</tr>";

        echo "<tr>";
        echo "<td>";
        echo '<p>Vertical distance between images (px):</p>';
        echo "</td>";
        echo "<td>";
        echo '<input type="text" name="multiple-pics[cg_gallery_no_voting][visual][HeightViewSpaceHeight]"  class="HeightViewSpaceHeight" maxlength="2" value="'. $jsonOptions[$GalleryID.'-nv']['visual']['HeightViewSpaceHeight'].'" ><br/>';
        echo "</td>";
        echo "</tr>";

        echo "</table>";
        echo "<br>";
        echo "<hr>";
        echo "<br>";
        echo "</div>";

    }

    if($value=="RowLookOrder"){

        // 1 = Height, 2 = Thumb, 3 = Row
        if($InfiniteScroll==3){$InfiniteScrollRow="checked";}
        else{$InfiniteScrollRow="";}

        echo "<div class='cg_options_sortableContainer'>";
        echo '<input type="hidden" name="multiple-pics[cg_gallery_no_voting][general][order][]" value="r" >';
        echo "<table>";
        echo "<tr><td>";
        echo '<p><b>Gallery Row View:<br/>(Same amount of images in each row)</b></p>';
        echo "</td>";
        echo "<td class='cg_options_sortableDiv'>";
        if($key==1 or $key==2){ $cgHideClass = '';}
        else{$cgHideClass = ' cg_hide';}
        $cgHideClass = '';

        echo '<div class="cg_options_order"><u>'.$i.'. Order</u></div><div class="cg_options_order_change_order cg_move_view_to_bottom'.$cgHideClass.'"><i></i></div>';
        if($key==2 or $key==3){$cgHideClass = '';}
        else{$cgHideClass = ' cg_hide';}
        $cgHideClass = '';
        echo '<div class="cg_options_order_change_order cg_move_view_to_top'.$cgHideClass.'"><i></i></div>';
        echo "</td>";
        echo "</tr>";
        echo "<tr>";
        echo "<td>";
        echo '<p>Activate Row View:</p>';
        echo "</td>";
        echo "<td>";
        echo '<input type="checkbox" class="cg_shortcode_checkbox RowLook" name="multiple-pics[cg_gallery_no_voting][general][RowLook]" checked="' .  $jsonOptions[$GalleryID.'-nv']['general']['RowLook']  . '"><br/>';
        echo "</td>";
        echo "</tr>";
        echo "<tr>";
        echo "<td>";
        echo '<p>Number of pics in a row</p>';
        echo "</td>";
        echo "<td>";
        echo '<input type="text" name="multiple-pics[cg_gallery_no_voting][general][PicsInRow]" maxlength="2" class="PicsInRow" value="'. $jsonOptions[$GalleryID.'-nv']['general']['PicsInRow'].'" maxlength="2"><br/>';
        echo "</td>";
        echo "</tr>";


        echo "<tr>";
        echo "<td>";
        echo '<p>Horizontal distance between images (px):</p>';
        echo "</td>";
        echo "<td>";
        echo '<input type="text" name="multiple-pics[cg_gallery_no_voting][visual][RowViewSpaceWidth]" maxlength="2" class="RowViewSpaceWidth" value="'. $jsonOptions[$GalleryID.'-nv']['visual']['RowViewSpaceWidth'].'"><br/>';
        echo "</td>";
        echo "</tr>";

        echo "<tr>";
        echo "<td>";
        echo '<p>Vertical distance between images (px):</p>';
        echo "</td>";
        echo "<td>";
        echo '<input type="text" name="multiple-pics[cg_gallery_no_voting][visual][RowViewSpaceHeight]" maxlength="2" class="RowViewSpaceHeight" value="'. $jsonOptions[$GalleryID.'-nv']['visual']['RowViewSpaceHeight'].'"><br/>';
        echo "</td>";
        echo "</tr>";

        echo "</table>";
        echo "<br>";
        echo "<hr>";
        echo "<br>";
        echo "</div>";

    }

}

echo "</div>";

echo "</div>";
