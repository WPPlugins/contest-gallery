<?php

//	echo '<input type="hidden" name="order[]" value="t" >';
echo '<div class="cg_view cgMultiplePicsOptions cg_short_code_multiple_pics_configuration_cg_gallery_container cg_short_code_multiple_pics_configuration_container cgViewHelper1 cg_active">';
echo "<table>";
echo "<tr>";
echo "<td>";
echo '<p>Number of images per screen (Pagination):</p>';
echo "</td>";
echo "<td>";
echo '<input type="text" name="PicsPerSite" class="PicsPerSite" maxlength="3" value="'.$PicsPerSite.'"><br/>';
echo "</td>";
echo "</tr>";

/*echo "<tr>";
echo "<td style='padding-left:20px;width:340px;'>";
echo '<p>Activate gallery background color:</p>';
echo "</td>";
echo "<td style='padding-left:0px;'>";
echo '<input type="checkbox" name="ActivateGalleryBackgroundColor" id="ActivateGalleryBackgroundColor" ' . $ActivateGalleryBackgroundColor  . '><br/>';
echo "</td>";
echo "</tr>";
echo "<tr>";
echo "<td>";
echo '<p>Gallery background color:</p>';
echo "</td>";
echo "<td>";
echo '<input type="text" id="GalleryBackgroundColor" name="GalleryBackgroundColor['.$GalleryBackgroundOpacity.']" class="demo" maxlength="7"  data-opacity="'.$GalleryBackgroundOpacity.'" value="'.$GalleryBackgroundColor.'" ' . $GalleryBackgroundColorFields  . ' style="' . $GalleryBackgroundColorStyle  . ' height:27px;">';

//echo '<input type="text" name="cg_row_look_border_color" maxlength="7" id="cg_row_look_border_width" value="'.$RowViewBorderColor.'" ' . $RowLookFields  . ' ' . $RowLookFieldsStyle  . '><br/>';
echo "</td>";
echo "</tr>";*/

echo "<tr>";
echo "<td>";
//echo '<p>Enable full window button:<br><strong>(Full window button is not visible<br>if gallery already full window)</strong></p>';
echo '<p>Enable full window button:</p>';
echo "</td>";
echo "<td style='padding-left:0;'>";
echo '<input type="checkbox" name="FullSizeGallery" class="FullSizeGallery" ' . $FullSizeGallery . '><br/>';
echo "</td>";
echo "</tr>";

echo "<tr>";
echo "<td>";
//echo '<p>Enable full screen button:<br><strong>(Will appear when joining full window.<br>In gallery upload form will be always<br>opened in full window because image upload<br>is not supported in full screen by browsers.)</strong></p>';
echo '<p>Enable full screen button:<br><strong>(Will appear when joining full window)</strong></p>';
echo "</td>";
echo "<td style='padding-left:0px;'>";
echo '<input type="checkbox" name="FullSize" class="FullSize" ' . $FullSize . '><br/>';
echo "</td>";
echo "</tr>";

echo "<tr>";
echo "<td>";
echo '<p>Allow search for images:<br/>(Search by fields content, categories,<br>picture name or EXIF data (if available).</p>';
echo "</td>";
echo "<td>";
echo '<input type="checkbox" name="Search" class="Search" ' . $Search . '><br/>';
echo "</td>";
echo "</tr>";
echo "<tr>";
echo "<td>";
echo '<p>Allow sort:<br/><strong>(Order by rating is not available if <br>"Show only user votes" or <br>"Hide voting until user vote" is activated)</strong></p>';
echo "</td>";
echo "<td>";
echo '<input type="checkbox" name="AllowSort" class="AllowSort"  ' . $AllowSort . '><br/>';
echo "</td>";
echo "</tr>";

echo "<tr>";
echo "<td>";
echo '<p>Allow sort options:<br><span class="cgAllowSortDependsOnMessage cg_hide" >(Allow sort has to be activated)</span></p>';
echo "</td>";
echo "<td>";

$cgDateDescSortCheck = (in_array('date-desc',$AllowSortOptionsArray)) ? '' : 'cg_unchecked';
$cgDateAscSortCheck = (in_array('date-asc',$AllowSortOptionsArray)) ? '' : 'cg_unchecked';
$cgRateDescSortCheck = (in_array('rate-desc',$AllowSortOptionsArray)) ? '' : 'cg_unchecked';
$cgRateAscSortCheck = (in_array('rate-asc',$AllowSortOptionsArray)) ? '' : 'cg_unchecked';
$cgRateDescAverageSortCheck = (in_array('rate-average-desc',$AllowSortOptionsArray)) ? '' : 'cg_unchecked';
$cgRateAscAverageSortCheck = (in_array('rate-average-asc',$AllowSortOptionsArray)) ? '' : 'cg_unchecked';
$cgCommentDescSortCheck = (in_array('comment-desc',$AllowSortOptionsArray)) ? '' : 'cg_unchecked';
$cgCommentAscSortCheck = (in_array('comment-asc',$AllowSortOptionsArray)) ? '' : 'cg_unchecked';
$cgRandomSortCheck = (in_array('random',$AllowSortOptionsArray)) ? '' : 'cg_unchecked';

echo "<input type='hidden' name='AllowSortOptionsArray[]' value='date-desc' class='cg-allow-sort-input' />";
echo "<input type='hidden' name='AllowSortOptionsArray[]' value='date-asc' class='cg-allow-sort-input' />";
echo "<input type='hidden' name='AllowSortOptionsArray[]' value='rate-desc' class='cg-allow-sort-input' />";
echo "<input type='hidden' name='AllowSortOptionsArray[]' value='rate-asc' class='cg-allow-sort-input' />";
echo "<input type='hidden' name='AllowSortOptionsArray[]' value='rate-average-desc' class='cg-allow-sort-input' />";
echo "<input type='hidden' name='AllowSortOptionsArray[]' value='rate-average-asc' class='cg-allow-sort-input' />";
echo "<input type='hidden' name='AllowSortOptionsArray[]' value='comment-desc' class='cg-allow-sort-input' />";
echo "<input type='hidden' name='AllowSortOptionsArray[]' value='comment-asc' class='cg-allow-sort-input' />";
echo "<input type='hidden' name='AllowSortOptionsArray[]' value='random' class='cg-allow-sort-input' />";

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
echo "<select name='PreselectSort' class='PreselectSort'>";

$PreselectSort_date_descend_selected = ($PreselectSort=='date_descend') ? 'selected' : '';
$PreselectSort_date_ascend_selected = ($PreselectSort=='date_ascend') ? 'selected' : '';
$PreselectSort_rating_descend_selected = ($PreselectSort=='rating_descend') ? 'selected' : '';
$PreselectSort_rating_ascend_selected = ($PreselectSort=='rating_ascend') ? 'selected' : '';
$PreselectSort_rating_descend_average_selected = ($PreselectSort=='rating_descend_average') ? 'selected' : '';
$PreselectSort_rating_ascend_average_selected = ($PreselectSort=='rating_ascend_average') ? 'selected' : '';
$PreselectSort_comments_descend_selected = ($PreselectSort=='comments_descend') ? 'selected' : '';
$PreselectSort_comments_ascend_selected = ($PreselectSort=='comments_ascend') ? 'selected' : '';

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
echo '<input type="checkbox" name="RandomSort" class="RandomSort" ' . $RandomSort . '><br/>';
echo "</td>";
echo "</tr>";
echo "<tr>";
echo '<td style="padding-bottom: 15px;">';
echo '<p>Random sort button:</p>';
echo "</td>";
echo '<td style="padding-bottom: 15px;">';
echo '<input type="checkbox" name="RandomSortButton" class="RandomSortButton" ' . $RandomSortButton . '><br/>';
echo "</td>";
echo "</tr>";
echo "<tr>";
echo "<td>";
echo '<p style="margin:0;">Bright color sites top controls style:<br>(Spinning loader color is also included)</p>';
echo "</td>";
echo "<td>";
echo '<input type="radio" name="FeControlsStyle" class="FeControlsStyleWhite" ' . $FeControlsStyleWhite . ' value="white"/><br/>';
echo "</td>";
echo "</tr>";
echo "<tr>";
echo "<td>";
echo '<p style="margin:0;">Dark color sites top controls style:<br>(Spinning loader color is also included)</p>';
echo "</td>";
echo "<td>";
echo '<input type="radio" name="FeControlsStyle" class="FeControlsStyleBlack" ' . $FeControlsStyleBlack . ' value="black"><br/>';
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
    if($GalleryUploadOnlyUser){
        $GalleryUpload = '';
    }
}
echo "<input id='GalleryUpload' type='checkbox' name='GalleryUpload' $GalleryUpload >";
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

foreach($order as $key => $value){

    $i++;

    if($value=="SliderLookOrder" or $showSliderViewOption==true && $showSliderViewOptionSet==false){

        $showSliderViewOptionSet = true;

        // 1 = Height, 2 = Thumb, 3 = Row
        if($InfiniteScroll==2){$InfiniteScrollThumb="checked";}
        else{$InfiniteScrollThumb="";}

        echo "<div class='cg_options_sortableContainer'>";
        echo '<input type="hidden" name="order[]" value="s" >';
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
        echo '<input type="checkbox" name="SliderLook" class="SliderLook" ' . $SliderLook  . '><br/>';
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
        echo '<input type="hidden" name="order[]" value="t" >';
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
        echo '<input type="checkbox" name="ThumbLook" class="ThumbLook" ' . $ThumbLook  . '><br/>';
        echo "</td>";
        echo "</tr>";
        echo "<tr>";
        echo "<td>";
        echo '<p>Width thumbs (px):</p>';
        echo "</td>";
        echo "<td>";
        echo '<input type="text" name="WidthThumb" class="WidthThumb" maxlength="3" value="'.$WidthThumb.'"><br/>';
        echo "</td>";
        echo "</tr>";
        echo "<tr>";
        echo "<td>";
        echo '<p>Height thumbs (px):</p>';
        echo "</td>";
        echo "<td>";
        echo '<input type="text" name="HeightThumb" class="HeightThumb" maxlength="3" value="'.$HeightThumb.'"><br/>';
        echo "</td>";
        echo "</tr>";
        echo "<tr>";
        echo "<td>";
        echo '<p>Distance between thumbs horizontal (px):</p>';
        echo "</td>";
        echo "<td>";
        echo '<input type="text" name="DistancePics" class="DistancePics" maxlength="2" value="'.$DistancePics.'"><br/>';
        echo "</td>";
        echo "</tr>";
        echo "<tr>";
        echo "<td >";
        echo '<p>Distance between thumbs vertical (px):</p>';
        echo "</td>";
        echo "<td>";
        echo '<input type="text" name="DistancePicsV" class="DistancePicsV" maxlength="2"  value="'.$DistancePicsV.'"><br/>';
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
        echo '<input type="hidden" name="order[]" value="h" >';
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
        echo '<input type="checkbox" class="HeightLook" name="HeightLook" ' . $HeightLook  . '><br/>';
        echo "</td>";
        echo "</tr>";
        echo "<tr>";
        echo "<td>";
        echo '<p>Height of pics in a row (px):</p>';
        echo "</td>";
        echo "<td>";
        echo '<input type="text" maxlength="3" name="HeightLookHeight" class="HeightLookHeight" value="'.$HeightLookHeight.'" maxlength="3"><br/>';
        echo "</td>";
        echo "</tr>";

        echo "<tr>";
        echo "<td>";
        echo '<p>Horizontal distance between images (px):</p>';
        echo "</td>";
        echo "<td>";
        echo '<input type="text" name="HeightViewSpaceWidth" class="HeightViewSpaceWidth" maxlength="2" value="'.$HeightViewSpaceWidth.'"><br/>';
        echo "</td>";
        echo "</tr>";

        echo "<tr>";
        echo "<td>";
        echo '<p>Vertical distance between images (px):</p>';
        echo "</td>";
        echo "<td>";
        echo '<input type="text" name="HeightViewSpaceHeight"  class="HeightViewSpaceHeight" maxlength="2" value="'.$HeightViewSpaceHeight.'" ><br/>';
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
        echo '<input type="hidden" name="order[]" value="r" >';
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
        echo '<input type="checkbox" class="RowLook" name="RowLook" ' . $RowLook  . '><br/>';
        echo "</td>";
        echo "</tr>";
        echo "<tr>";
        echo "<td>";
        echo '<p>Number of pics in a row</p>';
        echo "</td>";
        echo "<td>";
        echo '<input type="text" name="PicsInRow" maxlength="2" class="PicsInRow" value="'.$PicsInRow.'" maxlength="2"><br/>';
        echo "</td>";
        echo "</tr>";


        echo "<tr>";
        echo "<td>";
        echo '<p>Horizontal distance between images (px):</p>';
        echo "</td>";
        echo "<td>";
        echo '<input type="text" name="RowViewSpaceWidth" maxlength="2" class="RowViewSpaceWidth" value="'.$RowViewSpaceWidth.'"><br/>';
        echo "</td>";
        echo "</tr>";

        echo "<tr>";
        echo "<td>";
        echo '<p>Vertical distance between images (px):</p>';
        echo "</td>";
        echo "<td>";
        echo '<input type="text" name="RowViewSpaceHeight" maxlength="2" class="RowViewSpaceHeight" value="'.$RowViewSpaceHeight.'"><br/>';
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
