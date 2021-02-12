<?php

echo '<div  class="cg_view cgSinglePicOptions cg_short_code_single_pic_configuration_cg_gallery_winner_container cg_short_code_single_pic_configuration_container cg_hide cgViewHelper2">';

echo "<table>";

echo "<tr><td colspan='2'>";
echo '<p><b><u>Gallery slide out or slider view</u></b></p>';
echo "</td>";
echo "</tr>";

echo "<tr>";
echo "<td>";
echo 'View images as gallery slide out:<br>';
echo 'View images as full window slider:<br>';
echo 'View images as full window blog view:';
echo "</td>";

echo "<td>";

$AllowGalleryScriptUser = (!empty($jsonOptions[$GalleryID.'-w']['general']['AllowGalleryScript'])) ? 'checked' : '';
$SliderFullWindowUser = (!empty($jsonOptions[$GalleryID.'-w']['pro']['SliderFullWindow'])) ? 'checked' : '';
$BlogLookFullWindowNoVoting = (!empty($jsonOptions[$GalleryID.'-w']['visual']['BlogLookFullWindow'])) ? 'checked' : '';

echo '<input type="radio" name="multiple-pics[cg_gallery_winner][general][AllowGalleryScript]" ' . $AllowGalleryScriptUser . ' class="AllowGalleryScript"> <br/>';
echo '<input type="radio" name="multiple-pics[cg_gallery_winner][pro][SliderFullWindow]" ' . $SliderFullWindowUser . ' class="SliderFullWindow"><br/>';
echo '<input type="radio" name="multiple-pics[cg_gallery_winner][visual][BlogLookFullWindow]" ' . $BlogLookFullWindowNoVoting . ' class="BlogLookFullWindow"><br/>';

echo "</td>";
echo "</tr>";

echo "<tr class='cg_image_view_background_style'>";
echo "<td style='padding-top: 10px;'>";
echo 'Image view background bright style:<br>';
echo 'Image view background dark style:';
echo "</td>";

if(empty($jsonOptions[$GalleryID.'-w'])){
    $GalleryStyleCenterBlackChecked = 'checked';
}else{
    if(empty($jsonOptions[$GalleryID.'-w']['visual']['GalleryStyle'])){
        $GalleryStyleCenterBlackChecked = 'checked';
    }else{
        $GalleryStyleCenterBlackChecked = ($jsonOptions[$GalleryID.'-w']['visual']['GalleryStyle']=='center-black') ? 'checked' : '';
    }
}

if(empty($jsonOptions[$GalleryID.'-w'])){
    $GalleryStyleCenterWhiteChecked = '';
}else{
    if(empty($jsonOptions[$GalleryID.'-w']['visual']['GalleryStyle'])){
        $GalleryStyleCenterWhiteChecked = '';
    }else{
        $GalleryStyleCenterWhiteChecked = ($jsonOptions[$GalleryID.'-w']['visual']['GalleryStyle']=='center-white') ? 'checked' : '';
    }
}

echo "<td style='padding-top: 10px;'>";
echo '<input type="radio"  name="multiple-pics[cg_gallery_winner][visual][GalleryStyle]" ' . $GalleryStyleCenterWhiteChecked . ' class="GalleryStyle" value="center-white" ><br/>';
echo '<input type="radio"  name="multiple-pics[cg_gallery_winner][visual][GalleryStyle]" ' . $GalleryStyleCenterBlackChecked . ' class="GalleryStyle" value="center-black" ><br/>';
echo "</td>";
echo "</tr>";

echo "<tr>";
echo "<td>";
echo 'Slide effect horizontal:<br/>';
echo 'Slide effect vertical:<br/>';

echo "</td>";

echo "<td>";
$SlideTransitionChecked = ($jsonOptions[$GalleryID.'-w']['pro']['SlideTransition']=='translateX') ?  'checked' :  '';
echo '<input type="radio" name="multiple-pics[cg_gallery_winner][pro][SlideTransition]" '.$SlideTransitionChecked.' class="SlideHorizontal" value="translateX" /><br/>';
$SlideTransitionChecked = ($jsonOptions[$GalleryID.'-w']['pro']['SlideTransition']=='slideDown') ?  'checked' :  '';
echo '<input type="radio" name="multiple-pics[cg_gallery_winner][pro][SlideTransition]" '.$SlideTransitionChecked.' class="SlideVertical" value="slideDown" /><br/>';
echo "</td>";
echo "</tr>";


echo "<tr>";
echo "<td>";
echo '<p>Start gallery full window view<br> as slide out by clicking an image:<br><strong>(Will not start automatically full window<br>
when clicking image in slider view.)</strong></p>';
echo "</td>";

echo "<td>";
//echo "source:".$OriginalSourceLinkInSlider;
echo '<input type="checkbox" name="multiple-pics[cg_gallery_winner][general][FullSizeSlideOutStart]" checked="' . $jsonOptions[$GalleryID.'-w']['general']['FullSizeSlideOutStart'] . '" class="cg_shortcode_checkbox FullSizeSlideOutStart"><br/>';
echo "</td>";
echo "</tr>";

echo "<tr>";

if(function_exists('exif_read_data')){


    echo "<td>";
    echo '<p>Show EXIF data:</p>';
    echo "</td>";

    echo "<td>";
    echo '<input type="checkbox" name="multiple-pics[cg_gallery_winner][pro][ShowExif]" checked="' . $jsonOptions[$GalleryID.'-w']['pro']['ShowExif'] . '" class="cg_shortcode_checkbox ShowExif"><br/>';
    echo "</td>";

}else{

    echo "<td colspan='2'>";
    echo "<p><b>Show EXIF data can not be activated. <br>Please contact your provider<br>to enable exif_read_data function.</b></p>";
    echo "</td>";

}
echo "</tr>";

echo "<tr>";
echo "<td>";
echo '<p>Enable full window button:</p>';
echo "</td>";

$jsonOptions[$GalleryID.'-w']['visual']['ImageViewFullWindow'] = (!isset($jsonOptions[$GalleryID.'-w']['visual']['ImageViewFullWindow'])) ? 1 : $jsonOptions[$GalleryID.'-w']['visual']['ImageViewFullWindow'];

echo "<td>";
echo '<input type="checkbox" name="multiple-pics[cg_gallery_winner][visual][ImageViewFullWindow]" checked="' . $jsonOptions[$GalleryID.'-w']['visual']['ImageViewFullWindow'] . '" class="cg_shortcode_checkbox ImageViewFullWindow"><br/>';
echo "</td>";
echo "</tr>";

echo "<tr>";
echo "<td>";
echo '<p>Enable full screen button:<br>
<strong>(Will appear when joining full window)</strong></p>';
echo "</td>";

$jsonOptions[$GalleryID.'-w']['visual']['ImageViewFullScreen'] = (!isset($jsonOptions[$GalleryID.'-w']['visual']['ImageViewFullScreen'])) ? 1 : $jsonOptions[$GalleryID.'-w']['visual']['ImageViewFullScreen'];

echo "<td>";
echo '<input type="checkbox" name="multiple-pics[cg_gallery_winner][visual][ImageViewFullScreen]" checked="' . $jsonOptions[$GalleryID.'-w']['visual']['ImageViewFullScreen'] . '" class="cg_shortcode_checkbox ImageViewFullScreen"><br/>';
echo "</td>";
echo "</tr>";

echo "<tr>";
echo "<td>";
echo '<p>Download button original image source:</p>';
echo "</td>";

echo "<td>";
//echo "source:".$OriginalSourceLinkInSlider;
echo '<input type="checkbox" name="multiple-pics[cg_gallery_winner][visual][OriginalSourceLinkInSlider]" checked="' . $jsonOptions[$GalleryID.'-w']['visual']['OriginalSourceLinkInSlider'] . '" class="cg_shortcode_checkbox OriginalSourceLinkInSlider"><br/>';
echo "</td>";
echo "</tr>";

echo "<tr>";
echo "<td>";
echo '<p>Show Nickname who uploaded image:<br>(If a registered user uploaded an image)</p>';
echo "</td>";

echo "<td>";
//echo "source:".$OriginalSourceLinkInSlider;
echo '<input type="checkbox" class="'.$cgProFalse.' cg_shortcode_checkbox ShowNickname" name="multiple-pics[cg_gallery_winner][pro][ShowNickname]" checked="' . $jsonOptions[$GalleryID.'-w']['pro']['ShowNickname'] . '" > '.$cgProFalseText.'<br/>';
echo "</td>";
echo "</tr>";


echo "<tr><td colspan='2'>";
echo '<p><b><u>Original source link only</u></b></p>';
echo "</td>";
echo "</tr>";

echo "<tr>";

echo "<td>";
echo '<p>Forward directly to original source<br> after clicking an image:<br><b>(Only for gallery views.<br>Slider and blog view will work as usual.)</b></p>';
echo "</td>";

echo "<td>";
echo '<input type="radio" name="multiple-pics[cg_gallery_winner][general][FullSizeImageOutGallery]" checked="' . $jsonOptions[$GalleryID.'-w']['general']['FullSizeImageOutGallery'] . '" class="FullSizeImageOutGallery"><br/>';
echo "</td>";
echo "</tr>";


if($ScaleOnly=='checked'){
    $displayNone = 'display:none;';
}
else{
    $displayNone = '';
}

if($ScaleAndCut=='checked'){
    $ScaleOnly = 'checked';
}


echo "<tr style='$displayNone'>";



echo "<td>";
echo '<p>Scale only:  </p>';
echo "</td>";

echo "<td>";
echo '<input type="checkbox" name="multiple-pics[cg_gallery_winner][general][ScaleOnly]" checked="' . $jsonOptions[$GalleryID.'-w']['general']['ScaleOnly'] . '" class="cg_shortcode_checkbox ScaleWidthGalery"><br/>';
echo "</td>";



echo "</tr>";

echo "<tr style='display:none;'>";

echo "<td>";
echo '<p>Scale and cut:</p>';
echo "</td>";
echo "<td>";
echo '<input type="checkbox" name="multiple-pics[cg_gallery_winner][general][ScaleAndCut]" checked="' . $jsonOptions[$GalleryID.'-w']['general']['ScaleAndCut'] . '" class="cg_shortcode_checkbox ScaleSizesGalery"><br/>';
echo "</td>";

echo "</tr>";



echo "<tr><td colspan='2'>";
echo '<p><br/><b><u>Only gallery view</u></b><br/>';
echo '</p>';
echo "</td>";
echo "</tr>";

echo "<tr>";

echo "<td>";
echo '<p>Make images unclickable: <br><strong>(Images can not be clicked.<br>Configuration of rating out of gallery is possible.<br>Only for gallery views.<br>Slider and blog view will work as usual.)</strong></p>';
echo "</td>";

echo "<td>";
echo '<input type="radio" name="multiple-pics[cg_gallery_winner][general][OnlyGalleryView]" checked="' . $jsonOptions[$GalleryID.'-w']['general']['OnlyGalleryView'] . '" class="OnlyGalleryView"><br/>';
echo "</td>";
echo "</tr>";

echo "</table>";

echo "</div>";
