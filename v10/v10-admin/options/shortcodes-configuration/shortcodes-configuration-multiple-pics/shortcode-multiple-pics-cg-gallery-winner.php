<?php

if(!empty($jsonOptions[$galeryNR.'-w']['visual']['AllowSortOptions'])){
    $AllowSortOptionsArrayCgGalleryWinner = explode(',',$jsonOptions[$galeryNR.'-w']['visual']['AllowSortOptions']);
}else{
    $AllowSortOptionsArrayCgGalleryWinner = array();
}

//	echo '<input type="hidden" name="order[]" value="t" >';
echo '<div class="cg_view cgMultiplePicsOptions cg_short_code_multiple_pics_configuration_cg_gallery_winner_container cg_short_code_multiple_pics_configuration_container cg_hide cgViewHelper1">';
echo "<table>";
echo "<tr>";
echo "<td>";
echo '<p>Number of images per screen (Pagination):</p>';
echo "</td>";
echo "<td>";
echo '<input type="text" name="multiple-pics[cg_gallery_winner][general][PicsPerSite]" class="PicsPerSite" maxlength="3" value="'.$jsonOptions[$GalleryID.'-w']['general']['PicsPerSite'].'"><br/>';
echo "</td>";
echo "</tr>";

echo "<tr>";
echo "<td>";
echo '<p>Enable full window button:</p>';
echo "</td>";
echo "<td style='padding-left:0;'>";
echo '<input type="checkbox" name="multiple-pics[cg_gallery_winner][general][FullSizeGallery]" class="cg_shortcode_checkbox FullSizeGallery" checked="' . $jsonOptions[$GalleryID.'-w']['general']['FullSizeGallery'] . '"><br/>';
echo "</td>";
echo "</tr>";

echo "<tr>";
echo "<td>";
//echo '<p>Enable full screen button:<br><strong>(Will appear when joining full window.<br>In gallery upload form will be always<br>opened in full window because image upload<br>is not supported in full screen by browsers.)</strong></p>';
echo '<p>Enable full screen button:<br><strong>(Will appear when joining full window)</strong></p>';
echo "</td>";
echo "<td style='padding-left:0px;'>";
echo '<input type="checkbox" name="multiple-pics[cg_gallery_winner][general][FullSize]" class="cg_shortcode_checkbox FullSize" checked="' . $jsonOptions[$GalleryID.'-w']['general']['FullSize'] . '"><br/>';
echo "</td>";
echo "</tr>";

echo "<tr>";
echo "<td>";
echo '<p>Allow search for images:<br/>(Search by fields content, categories,<br>picture name or EXIF data (if available).</p>';
echo "</td>";
echo "<td>";
echo '<input type="checkbox" name="multiple-pics[cg_gallery_winner][pro][Search]" class="cg_shortcode_checkbox Search" checked="' . $jsonOptions[$GalleryID.'-w']['pro']['Search'] . '"><br/>';
echo "</td>";
echo "</tr>";
echo "<tr>";
echo "<td>";
echo '<p>Allow sort:<br/><strong>(Order by rating is not available if <br>"Show only user votes" or <br>"Hide voting until user vote" is activated)</strong></p>';
echo "</td>";
echo "<td>";
echo '<input type="checkbox" name="multiple-pics[cg_gallery_winner][general][AllowSort]" class="cg_shortcode_checkbox AllowSort" checked="' . $jsonOptions[$GalleryID.'-w']['general']['AllowSort'] . '"><br/>';
echo "</td>";
echo "</tr>";

echo "<tr>";
echo "<td>";
echo '<p>Allow sort options:<br><span class="cgAllowSortDependsOnMessage cg_hide">(Allow sort has to be activated)</span></p>';
echo "</td>";
echo "<td>";

$cgDateDescSortCheck = (in_array('date-desc',$AllowSortOptionsArrayCgGalleryWinner)) ? '' : 'cg_unchecked';
$cgDateAscSortCheck = (in_array('date-asc',$AllowSortOptionsArrayCgGalleryWinner)) ? '' : 'cg_unchecked';
$cgRateDescSortCheck = (in_array('rate-desc',$AllowSortOptionsArrayCgGalleryWinner)) ? '' : 'cg_unchecked';
$cgRateAscSortCheck = (in_array('rate-asc',$AllowSortOptionsArrayCgGalleryWinner)) ? '' : 'cg_unchecked';
$cgRateDescAverageSortCheck = (in_array('rate-average-desc',$AllowSortOptionsArrayCgGalleryWinner)) ? '' : 'cg_unchecked';
$cgRateAscAverageSortCheck = (in_array('rate-average-asc',$AllowSortOptionsArrayCgGalleryWinner)) ? '' : 'cg_unchecked';
$cgCommentDescSortCheck = (in_array('comment-desc',$AllowSortOptionsArrayCgGalleryWinner)) ? '' : 'cg_unchecked';
$cgCommentAscSortCheck = (in_array('comment-asc',$AllowSortOptionsArrayCgGalleryWinner)) ? '' : 'cg_unchecked';
$cgRandomSortCheck = (in_array('random',$AllowSortOptionsArrayCgGalleryWinner)) ? '' : 'cg_unchecked';

echo "<input type='hidden' name='multiple-pics[cg_gallery_winner][visual][AllowSortOptionsArray][]' value='date-desc' class='cg-allow-sort-input' />";
echo "<input type='hidden' name='multiple-pics[cg_gallery_winner][visual][AllowSortOptionsArray][]' value='date-asc' class='cg-allow-sort-input' />";
echo "<input type='hidden' name='multiple-pics[cg_gallery_winner][visual][AllowSortOptionsArray][]' value='rate-desc' class='cg-allow-sort-input' />";
echo "<input type='hidden' name='multiple-pics[cg_gallery_winner][visual][AllowSortOptionsArray][]' value='rate-asc' class='cg-allow-sort-input' />";
echo "<input type='hidden' name='multiple-pics[cg_gallery_winner][visual][AllowSortOptionsArray][]' value='rate-average-desc' class='cg-allow-sort-input' />";
echo "<input type='hidden' name='multiple-pics[cg_gallery_winner][visual][AllowSortOptionsArray][]' value='rate-average-asc' class='cg-allow-sort-input' />";
echo "<input type='hidden' name='multiple-pics[cg_gallery_winner][visual][AllowSortOptionsArray][]' value='comment-desc' class='cg-allow-sort-input' />";
echo "<input type='hidden' name='multiple-pics[cg_gallery_winner][visual][AllowSortOptionsArray][]' value='comment-asc' class='cg-allow-sort-input' />";
echo "<input type='hidden' name='multiple-pics[cg_gallery_winner][visual][AllowSortOptionsArray][]' value='random' class='cg-allow-sort-input' />";

echo '<div class="cgAllowSortOptionsContainer">
<label class="cg-allow-sort-option '.$cgDateDescSortCheck.'" data-cg-target="date-desc"><span class="cg-allow-sort-option-cat">Date desc</span><span class="cg-allow-sort-option-icon"></span></label>
<label class="cg-allow-sort-option '.$cgDateAscSortCheck.'" data-cg-target="date-asc"><span class="cg-allow-sort-option-cat">Date asc</span><span class="cg-allow-sort-option-icon"></span></label>
<label class="cg-allow-sort-option '.$cgRateDescSortCheck.'" data-cg-target="rate-desc"><span class="cg-allow-sort-option-cat">Rating desc</span><span class="cg-allow-sort-option-icon"></span></label>
<label class="cg-allow-sort-option '.$cgRateAscSortCheck.'" data-cg-target="rate-asc"><span class="cg-allow-sort-option-cat">Rating asc</span><span class="cg-allow-sort-option-icon"></span></label>
<label class="cg-allow-sort-option '.$cgRateDescAverageSortCheck.'" data-cg-target="rate-average-desc"><span class="cg-allow-sort-option-cat">Rating average desc</span><span class="cg-allow-sort-option-icon"></span></label>
<label class="cg-allow-sort-option '.$cgRateAscAverageSortCheck.'" data-cg-target="rate-average-asc"><span class="cg-allow-sort-option-cat">Rating average asc</span><span class="cg-allow-sort-option-icon"></span></label>
<label class="cg-allow-sort-option '.$cgCommentDescSortCheck.'" data-cg-target="comment-desc"><span class="cg-allow-sort-option-cat">Comments desc</span><span class="cg-allow-sort-option-icon"></span></label>
<label class="cg-allow-sort-option '.$cgCommentAscSortCheck.'" data-cg-target="comment-asc"><span class="cg-allow-sort-option-cat">Comments asc</span><span class="cg-allow-sort-option-icon"></span></label>
<label class="cg-allow-sort-option '.$cgRandomSortCheck.'" data-cg-target="random"><span class="cg-allow-sort-option-cat">Random</span><span class="cg-allow-sort-option-icon"></span></label>
</div>';
echo "</td>";
echo "</tr>";

echo "<tr>";
echo "<td>";
echo '<p>Preselect order when page loads:<br><span class="cgPreselectSortMessage">(Random sort has to be deactivated)</span></p>';
echo "</td>";
echo "<td>";
echo "<select name='multiple-pics[cg_gallery_winner][pro][PreselectSort]' class='PreselectSort'>";

$PreselectSort_date_descend_selected = ($jsonOptions[$GalleryID.'-w']['pro']['PreselectSort']=='date_descend') ? 'selected' : '';
$PreselectSort_date_ascend_selected = ($jsonOptions[$GalleryID.'-w']['pro']['PreselectSort']=='date_ascend') ? 'selected' : '';
$PreselectSort_rating_descend_selected = ($jsonOptions[$GalleryID.'-w']['pro']['PreselectSort']=='rating_descend') ? 'selected' : '';
$PreselectSort_rating_ascend_selected = ($jsonOptions[$GalleryID.'-w']['pro']['PreselectSort']=='rating_ascend') ? 'selected' : '';
$PreselectSort_rating_descend_average_selected = ($jsonOptions[$GalleryID.'-w']['pro']['PreselectSort']=='rating_descend_average') ? 'selected' : '';
$PreselectSort_rating_ascend_average_selected = ($jsonOptions[$GalleryID.'-w']['pro']['PreselectSort']=='rating_ascend_average') ? 'selected' : '';
$PreselectSort_comments_descend_selected = ($jsonOptions[$GalleryID.'-w']['pro']['PreselectSort']=='comments_descend') ? 'selected' : '';
$PreselectSort_comments_ascend_selected = ($jsonOptions[$GalleryID.'-w']['pro']['PreselectSort']=='comments_ascend') ? 'selected' : '';

echo "<option value='date_descend' $PreselectSort_date_descend_selected>Date descending</option>";
echo "<option value='date_ascend' $PreselectSort_date_ascend_selected>Date ascending</option>";
echo "<option value='rating_descend' $PreselectSort_rating_descend_selected>Rating descending</option>";
echo "<option value='rating_ascend' $PreselectSort_rating_ascend_selected>Rating ascending</option>";
echo "<option value='rating_descend_average' $PreselectSort_rating_descend_average_selected>Rating average descending</option>";
echo "<option value='rating_ascend_average' $PreselectSort_rating_ascend_average_selected>Rating average ascending</option>";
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
echo '<input type="checkbox" name="multiple-pics[cg_gallery_winner][general][RandomSort]" class="cg_shortcode_checkbox RandomSort" checked="' . $jsonOptions[$GalleryID.'-w']['general']['RandomSort'] . '"><br/>';
echo "</td>";
echo "</tr>";
echo "<tr>";
echo '<td style="padding-bottom: 15px;">';

echo '<p>Random sort button:</p>';
echo "</td>";
echo '<td style="padding-bottom: 15px;">';

echo '<input type="checkbox" name="multiple-pics[cg_gallery_winner][general][RandomSortButton]" class="cg_shortcode_checkbox RandomSortButton" checked="' . $jsonOptions[$GalleryID.'-w']['general']['RandomSortButton'] . '"><br/>';
echo "</td>";
echo "</tr>";
echo "<tr>";
echo "<td>";
echo '<p style="margin:0;">Bright color sites top controls style:<br>(Spinning loader color is also included)</p>';
echo "</td>";

echo "<td>";
if(empty($jsonOptions[$GalleryID.'-w'])){
    $FeControlsStyleWhiteChecked = 'checked';
}else{
    $FeControlsStyleWhiteChecked = ($jsonOptions[$GalleryID.'-w']['visual']['FeControlsStyle']=='white') ? 'checked' : '';
}
echo '<input type="radio" name="multiple-pics[cg_gallery_winner][visual][FeControlsStyle]" class="FeControlsStyleWhite" ' . $FeControlsStyleWhiteChecked . ' value="white" /><br/>';
echo "</td>";
echo "</tr>";
echo "<tr>";
echo "<td>";
echo '<p style="margin:0;">Dark color sites top controls style:<br>(Spinning loader color is also included)</p>';
echo "</td>";
echo "<td>";
if(empty($jsonOptions[$GalleryID.'-w'])){
    $FeControlsStyleBlackChecked = '';
}else{
    $FeControlsStyleBlackChecked = ($jsonOptions[$GalleryID.'-w']['visual']['FeControlsStyle']=='black') ? 'checked' : '0';
}
echo '<input type="radio" name="multiple-pics[cg_gallery_winner][visual][FeControlsStyle]" class="FeControlsStyleBlack" ' . $FeControlsStyleBlackChecked . ' value="black" /><br/>';
echo "</td>";

echo "</tr>";


echo "<tr>";
echo "<td>";
echo '<a class="cg_go_to_image_view_background_style" href="#cgGoToImageViewBackgroundStyle"><p style="margin:0;">Opened image background color<br>can be configured here</p></a>';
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
    $jsonOptions[$GalleryID.'-w']['pro']['GalleryUpload'] = 0;// do it just to be gettable
   // if($GalleryUploadOnlyUser){
     //   $jsonOptions[$GalleryID.'-w']['pro']['GalleryUpload'] = 1;
   // }
}

echo '<p><b>is not available for cg_gallery_winner shortcode</b></p>';

//echo "<input class='cg_shortcode_checkbox GalleryUpload' type='checkbox' name='multiple-pics[cg_gallery_winner][pro][GalleryUpload]' checked=\"" . $jsonOptions[$GalleryID.'-w']['pro']['GalleryUpload'] . "\" >";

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

$showBlogViewOption = false;
$showBlogViewOptionSet = false;

if(!in_array("BlogLookOrder",$order)){
    $showBlogViewOption = true;
}

$i = 0;



if(!empty($jsonOptions[$GalleryID.'-w']['general']['ThumbLookOrder'])){
    $order = array();
    $order[$jsonOptions[$GalleryID.'-w']['general']['ThumbLookOrder']] = 'ThumbLookOrder';
    $order[$jsonOptions[$GalleryID.'-w']['general']['SliderLookOrder']] = 'SliderLookOrder';
    $order[$jsonOptions[$GalleryID.'-w']['general']['HeightLookOrder']] = 'HeightLookOrder';
    $order[$jsonOptions[$GalleryID.'-w']['general']['RowLookOrder']] = 'RowLookOrder';

    if(empty($jsonOptions[$GalleryID.'-w']['visual']['BlogLookOrder'])){
        $jsonOptions[$GalleryID.'-w']['visual']['BlogLookOrder'] = 5;
    }

    $order[$jsonOptions[$GalleryID.'-w']['visual']['BlogLookOrder']] = 'BlogLookOrder';

    ksort($order);

}else{
    $order = $order;
}

// add BlogLook here
$jsonOptions[$GalleryID.'-w']['visual']['BlogLook'] = (!empty($jsonOptions[$GalleryID.'-w']['visual']['BlogLook'])) ? $jsonOptions[$GalleryID.'-w']['visual']['BlogLook'] : 0;

foreach($order as $key => $value){

    $i++;

    if($value=="BlogLookOrder" or $showBlogViewOption==true && $showBlogViewOptionSet==false){

        $showBlogViewOptionSet = true;

        echo "<div class='cg_options_sortableContainer'>";
        echo '<input type="hidden" name="multiple-pics[cg_gallery_winner][general][order][]" value="b" >';
        echo "<table>";
        echo "<tr><td>";
        //echo '<input type="text" hidden name="id" value="' . $id . '" method="post" >';
        echo '<p><strong>NEW! Blog view</strong></p>';
        echo "</td>";
        echo "<td class='cg_options_sortableDiv'>";

        echo '<div class="cg_options_order"><u>'.$i.'. Order</u></div><div class="cg_options_order_change_order cg_move_view_to_bottom"><i></i></div>';
        echo '<div class="cg_options_order_change_order cg_move_view_to_top"><i></i></div>';
        echo "</td>";
        echo "</tr>";
        echo "<tr>";
        echo "<td>";
        echo '<p>Activate Blog View:</p>';
        echo "</td>";
        echo "<td>";
        echo '<input type="checkbox" name="multiple-pics[cg_gallery_winner][visual][BlogLook]" class="cg_shortcode_checkbox BlogLook" checked="' . $jsonOptions[$GalleryID.'-w']['visual']['BlogLook']  . '"><br/>';
        echo "</td>";
        echo "</tr>";


        echo "</table>";
        echo "<br>";
        echo "<hr>";
        echo "<br>";
        echo "</div>";

    }

    if($value=="SliderLookOrder" or $showSliderViewOption==true && $showSliderViewOptionSet==false){

        $showSliderViewOptionSet = true;

        echo "<div class='cg_options_sortableContainer'>";
        echo '<input type="hidden" name="multiple-pics[cg_gallery_winner][general][order][]" value="s" >';
        echo "<table>";
        echo "<tr><td>";
        //echo '<input type="text" hidden name="id" value="' . $id . '" method="post" >';
        echo '<p><strong>Slider view</strong></p>';
        echo "</td>";
        echo "<td class='cg_options_sortableDiv'>";

        echo '<div class="cg_options_order"><u>'.$i.'. Order</u></div><div class="cg_options_order_change_order cg_move_view_to_bottom"><i></i></div>';
        echo '<div class="cg_options_order_change_order cg_move_view_to_top"><i></i></div>';
        echo "</td>";
        echo "</tr>";
        echo "<tr>";
        echo "<td>";
        echo '<p>Activate Slider View:</p>';
        echo "</td>";
        echo "<td>";
        echo '<input type="checkbox" name="multiple-pics[cg_gallery_winner][general][SliderLook]" class="cg_shortcode_checkbox SliderLook" checked="' . $jsonOptions[$GalleryID.'-w']['general']['SliderLook']  . '"><br/>';
        echo "</td>";
        echo "</tr>";

        $jsonOptions[$GalleryID.'-w']['visual']['SliderThumbNav'] = (!isset($jsonOptions[$GalleryID.'-w']['visual']['SliderThumbNav'])) ? 1 : $jsonOptions[$GalleryID.'-w']['visual']['SliderThumbNav'];

        echo "<tr>";
        echo "<td>";
        echo '<p>Enable thumbnail navigation:</p>';
        echo "</td>";
        echo "<td>";
        echo '<input type="checkbox" name="multiple-pics[cg_gallery_winner][visual][SliderThumbNav]" class="cg_shortcode_checkbox SliderThumbNav" checked="' . $jsonOptions[$GalleryID.'-w']['visual']['SliderThumbNav']  . '"><br/>';
        echo "</td>";
        echo "</tr>";

        echo "</table>";
        echo "<br>";
        echo "<hr>";
        echo "<br>";
        echo "</div>";

    }

    if($value=="ThumbLookOrder"){

        echo "<div class='cg_options_sortableContainer'>";
        echo '<input type="hidden" name="multiple-pics[cg_gallery_winner][general][order][]" value="t" >';
        echo "<table>";
        echo "<tr><td>";
        //echo '<input type="text" hidden name="id" value="' . $id . '" method="post" >';
        echo '<p><b>Gallery Thumb View</b></p>';
        echo "</td>";
        echo "<td class='cg_options_sortableDiv'>";

        echo '<div class="cg_options_order"><u>'.$i.'. Order</u></div><div class="cg_options_order_change_order cg_move_view_to_bottom"><i></i></div>';
        echo '<div class="cg_options_order_change_order cg_move_view_to_top"><i></i></div>';
        echo "</td>";
        echo "</tr>";
        echo "<tr>";
        echo "<td>";
        echo '<p>Activate Thumb View:</p>';
        echo "</td>";
        echo "<td>";
        echo '<input type="checkbox" name="multiple-pics[cg_gallery_winner][general][ThumbLook]" class="cg_shortcode_checkbox ThumbLook" checked="' .  $jsonOptions[$GalleryID.'-w']['general']['ThumbLook']  . '"><br/>';
        echo "</td>";
        echo "</tr>";
        echo "<tr>";
        echo "<td>";
        echo '<p>Width thumbs (px):</p>';
        echo "</td>";
        echo "<td>";
        echo '<input type="text" name="multiple-pics[cg_gallery_winner][general][WidthThumb]" class="WidthThumb" maxlength="3" value="'. $jsonOptions[$GalleryID.'-w']['general']['WidthThumb'].'"><br/>';
        echo "</td>";
        echo "</tr>";
        echo "<tr>";
        echo "<td>";
        echo '<p>Height thumbs (px):</p>';
        echo "</td>";
        echo "<td>";
        echo '<input type="text" name="multiple-pics[cg_gallery_winner][general][HeightThumb]" class="HeightThumb" maxlength="3" value="'. $jsonOptions[$GalleryID.'-w']['general']['HeightThumb'].'"><br/>';
        echo "</td>";
        echo "</tr>";
        echo "<tr>";
        echo "<td>";
        echo '<p>Distance between thumbs horizontal (px):</p>';
        echo "</td>";
        echo "<td>";
        echo '<input type="text" name="multiple-pics[cg_gallery_winner][general][DistancePics]" class="DistancePics" maxlength="2" value="'. $jsonOptions[$GalleryID.'-w']['general']['DistancePics'].'"><br/>';
        echo "</td>";
        echo "</tr>";
        echo "<tr>";
        echo "<td >";
        echo '<p>Distance between thumbs vertical (px):</p>';
        echo "</td>";
        echo "<td>";
        echo '<input type="text" name="multiple-pics[cg_gallery_winner][general][DistancePicsV]" class="DistancePicsV" maxlength="2"  value="'. $jsonOptions[$GalleryID.'-w']['general']['DistancePicsV'].'"><br/>';
        echo "</td>";
        echo "</tr>";

        echo "</table>";
        echo "<br>";
        echo "<hr>";
        echo "<br>";
        echo "</div>";

    }

    if($value=="HeightLookOrder"){

        echo "<div class='cg_options_sortableContainer'>";
        echo '<input type="hidden" name="multiple-pics[cg_gallery_winner][general][order][]" value="h" >';
        echo "<table>";
        echo "<tr><td>";
        echo '<p><b>Gallery Height View:</b></p>';
        echo "</td>";
        echo "<td class='cg_options_sortableDiv'>";

        echo '<div class="cg_options_order"><u>'.$i.'. Order</u></div><div class="cg_options_order_change_order cg_move_view_to_bottom"><i></i></div>';
        echo '<div class="cg_options_order_change_order cg_move_view_to_top"><i></i></div>';
        echo "</td>";
        echo "</tr>";
        echo "<tr>";
        echo "<td>";
        echo '<p>Activate Height View:</p>';
        echo "</td>";
        echo "<td>";
        echo '<input type="checkbox" class="cg_shortcode_checkbox HeightLook" name="multiple-pics[cg_gallery_winner][general][HeightLook]" checked="' .  $jsonOptions[$GalleryID.'-w']['general']['HeightLook']  . '"><br/>';
        echo "</td>";
        echo "</tr>";
        echo "<tr>";
        echo "<td>";
        echo '<p>Height of pics in a row (px):</p>';
        echo "</td>";
        echo "<td>";
        echo '<input type="text" maxlength="3" name="multiple-pics[cg_gallery_winner][general][HeightLookHeight]" class="HeightLookHeight" value="'. $jsonOptions[$GalleryID.'-w']['general']['HeightLookHeight'].'" maxlength="3"><br/>';
        echo "</td>";
        echo "</tr>";

        echo "<tr>";
        echo "<td>";
        echo '<p>Horizontal distance between images (px):</p>';
        echo "</td>";
        echo "<td>";
        echo '<input type="text" name="multiple-pics[cg_gallery_winner][visual][HeightViewSpaceWidth]" class="HeightViewSpaceWidth" maxlength="2" value="'. $jsonOptions[$GalleryID.'-w']['visual']['HeightViewSpaceWidth'].'"><br/>';
        echo "</td>";
        echo "</tr>";

        echo "<tr>";
        echo "<td>";
        echo '<p>Vertical distance between images (px):</p>';
        echo "</td>";
        echo "<td>";
        echo '<input type="text" name="multiple-pics[cg_gallery_winner][visual][HeightViewSpaceHeight]"  class="HeightViewSpaceHeight" maxlength="2" value="'. $jsonOptions[$GalleryID.'-w']['visual']['HeightViewSpaceHeight'].'" ><br/>';
        echo "</td>";
        echo "</tr>";

        echo "</table>";
        echo "<br>";
        echo "<hr>";
        echo "<br>";
        echo "</div>";

    }

    if($value=="RowLookOrder"){

        echo "<div class='cg_options_sortableContainer'>";
        echo '<input type="hidden" name="multiple-pics[cg_gallery_winner][general][order][]" value="r" >';
        echo "<table>";
        echo "<tr><td>";
        echo '<p><b>Gallery Row View:<br/>(Same amount of images in each row)</b></p>';
        echo "</td>";
        echo "<td class='cg_options_sortableDiv'>";

        echo '<div class="cg_options_order"><u>'.$i.'. Order</u></div><div class="cg_options_order_change_order cg_move_view_to_bottom"><i></i></div>';
        echo '<div class="cg_options_order_change_order cg_move_view_to_top"><i></i></div>';
        echo "</td>";
        echo "</tr>";
        echo "<tr>";
        echo "<td>";
        echo '<p>Activate Row View:</p>';
        echo "</td>";
        echo "<td>";
        echo '<input type="checkbox" class="cg_shortcode_checkbox RowLook" name="multiple-pics[cg_gallery_winner][general][RowLook]" checked="' .  $jsonOptions[$GalleryID.'-w']['general']['RowLook']  . '"><br/>';
        echo "</td>";
        echo "</tr>";
        echo "<tr>";
        echo "<td>";
        echo '<p>Number of pics in a row</p>';
        echo "</td>";
        echo "<td>";
        echo '<input type="text" name="multiple-pics[cg_gallery_winner][general][PicsInRow]" maxlength="2" class="PicsInRow" value="'. $jsonOptions[$GalleryID.'-w']['general']['PicsInRow'].'" maxlength="2"><br/>';
        echo "</td>";
        echo "</tr>";


        echo "<tr>";
        echo "<td>";
        echo '<p>Horizontal distance between images (px):</p>';
        echo "</td>";
        echo "<td>";
        echo '<input type="text" name="multiple-pics[cg_gallery_winner][visual][RowViewSpaceWidth]" maxlength="2" class="RowViewSpaceWidth" value="'. $jsonOptions[$GalleryID.'-w']['visual']['RowViewSpaceWidth'].'"><br/>';
        echo "</td>";
        echo "</tr>";

        echo "<tr>";
        echo "<td>";
        echo '<p>Vertical distance between images (px):</p>';
        echo "</td>";
        echo "<td>";
        echo '<input type="text" name="multiple-pics[cg_gallery_winner][visual][RowViewSpaceHeight]" maxlength="2" class="RowViewSpaceHeight" value="'. $jsonOptions[$GalleryID.'-w']['visual']['RowViewSpaceHeight'].'"><br/>';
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
