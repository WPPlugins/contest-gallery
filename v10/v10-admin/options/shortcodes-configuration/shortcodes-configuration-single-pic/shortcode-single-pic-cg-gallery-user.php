<?php

echo '<div  class="cg_view cgSinglePicOptions cg_short_code_single_pic_configuration_cg_gallery_user_container cg_short_code_single_pic_configuration_container cg_hide cgViewHelper2">';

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

$AllowGalleryScriptUser = (!empty($jsonOptions[$GalleryID.'-u']['general']['AllowGalleryScript'])) ? 'checked' : '';
$SliderFullWindowUser = (!empty($jsonOptions[$GalleryID.'-u']['pro']['SliderFullWindow'])) ? 'checked' : '';
$BlogLookFullWindowNoVoting = (!empty($jsonOptions[$GalleryID.'-w']['visual']['BlogLookFullWindow'])) ? 'checked' : '';

echo '<input type="radio" name="multiple-pics[cg_gallery_user][general][AllowGalleryScript]" ' . $AllowGalleryScriptUser . ' class="AllowGalleryScript"> <br/>';
echo '<input type="radio" name="multiple-pics[cg_gallery_user][pro][SliderFullWindow]" ' . $SliderFullWindowUser . ' class="SliderFullWindow"><br/>';
echo '<input type="radio" name="multiple-pics[cg_gallery_user][visual][BlogLookFullWindow]" ' . $BlogLookFullWindowNoVoting . ' class="BlogLookFullWindow"><br/>';
echo "</td>";
echo "</tr>";


echo "<tr class='cg_image_view_background_style'>";
echo "<td style='padding-top: 10px;'>";
echo 'Image view background bright style:<br>';
echo 'Image view background dark style:';
echo "</td>";

if(empty($jsonOptions[$GalleryID.'-u'])){
    $GalleryStyleCenterBlackChecked = 'checked';
}else{
    if(empty($jsonOptions[$GalleryID.'-u']['visual']['GalleryStyle'])){
        $GalleryStyleCenterBlackChecked = 'checked';
    }else{
        $GalleryStyleCenterBlackChecked = ($jsonOptions[$GalleryID.'-u']['visual']['GalleryStyle']=='center-black') ? 'checked' : '';
    }
}

if(empty($jsonOptions[$GalleryID.'-u'])){
    $GalleryStyleCenterWhiteChecked = '';
}else{
    if(empty($jsonOptions[$GalleryID.'-u']['visual']['GalleryStyle'])){
        $GalleryStyleCenterWhiteChecked = '';
    }else{
        $GalleryStyleCenterWhiteChecked = ($jsonOptions[$GalleryID.'-u']['visual']['GalleryStyle']=='center-white') ? 'checked' : '';
    }
}

echo "<td style='padding-top: 10px;'>";
echo '<input type="radio" name="multiple-pics[cg_gallery_user][visual][GalleryStyle]" ' . $GalleryStyleCenterWhiteChecked . ' class="GalleryStyle" value="center-white" ><br/>';
echo '<input type="radio" name="multiple-pics[cg_gallery_user][visual][GalleryStyle]" ' . $GalleryStyleCenterBlackChecked . ' class="GalleryStyle" value="center-black" ><br/>';
echo "</td>";
echo "</tr>";

echo "<tr>";
echo "<td>";
echo 'Slide effect horizontal:<br/>';
echo 'Slide effect vertical:<br/>';

echo "</td>";

echo "<td>";
$SlideTransitionChecked = ($jsonOptions[$GalleryID.'-u']['pro']['SlideTransition']=='translateX') ?  'checked' :  '';
echo '<input type="radio" name="multiple-pics[cg_gallery_user][pro][SlideTransition]" '.$SlideTransitionChecked.' class="SlideHorizontal" value="translateX" /><br/>';
$SlideTransitionChecked = ($jsonOptions[$GalleryID.'-u']['pro']['SlideTransition']=='slideDown') ?  'checked' :  '';
echo '<input type="radio" name="multiple-pics[cg_gallery_user][pro][SlideTransition]" '.$SlideTransitionChecked.' class="SlideVertical" value="slideDown" /><br/>';
echo "</td>";
echo "</tr>";


echo "<tr>";
echo "<td>";
echo '<p>Start gallery full window view<br> as slide out by clicking an image:<br><strong>(Will not start automatically full window<br>
when clicking image in slider view.)</strong></p>';
echo "</td>";

echo "<td>";
//echo "source:".$OriginalSourceLinkInSlider;
echo '<input type="checkbox" name="multiple-pics[cg_gallery_user][general][FullSizeSlideOutStart]" checked="' . $jsonOptions[$GalleryID.'-u']['general']['FullSizeSlideOutStart'] . '" class="cg_shortcode_checkbox FullSizeSlideOutStart"><br/>';
echo "</td>";
echo "</tr>";


echo "<tr>";

if(function_exists('exif_read_data')){


    echo "<td>";
    echo '<p>Show EXIF data:</p>';
    echo "</td>";

    echo "<td>";
    echo '<input type="checkbox" name="multiple-pics[cg_gallery_user][pro][ShowExif]" checked="' . $jsonOptions[$GalleryID.'-u']['pro']['ShowExif'] . '" class="cg_shortcode_checkbox ShowExif"><br/>';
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

$jsonOptions[$GalleryID.'-u']['visual']['ImageViewFullWindow'] = (!isset($jsonOptions[$GalleryID.'-u']['visual']['ImageViewFullWindow'])) ? 1 : $jsonOptions[$GalleryID.'-u']['visual']['ImageViewFullWindow'];

echo "<td>";
echo '<input type="checkbox" name="multiple-pics[cg_gallery_user][visual][ImageViewFullWindow]" checked="' . $jsonOptions[$GalleryID.'-u']['visual']['ImageViewFullWindow'] . '" class="cg_shortcode_checkbox ImageViewFullWindow"><br/>';
echo "</td>";
echo "</tr>";

echo "<tr>";
echo "<td>";
echo '<p>Enable full screen button:<br>
<strong>(Will appear when joining full window)</strong></p>';
echo "</td>";

$jsonOptions[$GalleryID.'-u']['visual']['ImageViewFullScreen'] = (!isset($jsonOptions[$GalleryID.'-u']['visual']['ImageViewFullScreen'])) ? 1 : $jsonOptions[$GalleryID.'-u']['visual']['ImageViewFullScreen'];

echo "<td>";
echo '<input type="checkbox" name="multiple-pics[cg_gallery_user][visual][ImageViewFullScreen]" checked="' . $jsonOptions[$GalleryID.'-u']['visual']['ImageViewFullScreen'] . '" class="cg_shortcode_checkbox ImageViewFullScreen"><br/>';
echo "</td>";
echo "</tr>";


echo "<tr>";
echo "<td>";
echo '<p>Download button original image source:</p>';
echo "</td>";

echo "<td>";
//echo "source:".$OriginalSourceLinkInSlider;
echo '<input type="checkbox" name="multiple-pics[cg_gallery_user][visual][OriginalSourceLinkInSlider]" checked="' . $jsonOptions[$GalleryID.'-u']['visual']['OriginalSourceLinkInSlider'] . '" class="cg_shortcode_checkbox OriginalSourceLinkInSlider"><br/>';
echo "</td>";
echo "</tr>";

echo "<tr>";
echo "<td>";
echo '<p>Show Nickname who uploaded image:<br>(If a registered user uploaded an image)</p>';
echo "</td>";

echo "<td>";
//echo "source:".$OriginalSourceLinkInSlider;
echo '<input type="checkbox" class="'.$cgProFalse.' cg_shortcode_checkbox ShowNickname" name="multiple-pics[cg_gallery_user][pro][ShowNickname]" checked="' . $jsonOptions[$GalleryID.'-u']['pro']['ShowNickname'] . '" > '.$cgProFalseText.'<br/>';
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
echo '<input type="radio" name="multiple-pics[cg_gallery_user][general][FullSizeImageOutGallery]" checked="' . $jsonOptions[$GalleryID.'-u']['general']['FullSizeImageOutGallery'] . '" class="FullSizeImageOutGallery"><br/>';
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
echo '<input type="checkbox" name="multiple-pics[cg_gallery_user][general][ScaleOnly]" checked="' . $jsonOptions[$GalleryID.'-u']['general']['ScaleOnly'] . '" class="cg_shortcode_checkbox ScaleWidthGalery"><br/>';
echo "</td>";



echo "</tr>";

echo "<tr style='display:none;'>";

echo "<td>";
echo '<p>Scale and cut:</p>';
echo "</td>";
echo "<td>";
echo '<input type="checkbox" name="multiple-pics[cg_gallery_user][general][ScaleAndCut]" checked="' . $jsonOptions[$GalleryID.'-u']['general']['ScaleAndCut'] . '" class="cg_shortcode_checkbox ScaleSizesGalery"><br/>';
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
echo '<input type="radio" name="multiple-pics[cg_gallery_user][general][OnlyGalleryView]" checked="' . $jsonOptions[$GalleryID.'-u']['general']['OnlyGalleryView'] . '" class="OnlyGalleryView"><br/>';
echo "</td>";
echo "</tr>";

echo "</table>";

echo "</div>";
