<?php

echo '<div  class="cg_view cgSinglePicOptions cg_short_code_single_pic_configuration_cg_gallery_no_voting_container cg_short_code_single_pic_configuration_container cg_hide cgViewHelper2">';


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

$AllowGalleryScriptNoVoting = (!empty($jsonOptions[$GalleryID.'-nv']['general']['AllowGalleryScript'])) ? 'checked' : '';
$SliderFullWindowNoVoting = (!empty($jsonOptions[$GalleryID.'-nv']['pro']['SliderFullWindow'])) ? 'checked' : '';
$BlogLookFullWindowNoVoting = (!empty($jsonOptions[$GalleryID.'-nv']['visual']['BlogLookFullWindow'])) ? 'checked' : '';

echo '<input type="radio" name="multiple-pics[cg_gallery_no_voting][general][AllowGalleryScript]" ' . $AllowGalleryScriptNoVoting . ' class="AllowGalleryScript"> <br/>';
echo '<input type="radio" name="multiple-pics[cg_gallery_no_voting][pro][SliderFullWindow]" ' . $SliderFullWindowNoVoting . ' class="SliderFullWindow"><br/>';
echo '<input type="radio" name="multiple-pics[cg_gallery_no_voting][visual][BlogLookFullWindow]" ' . $BlogLookFullWindowNoVoting . ' class="BlogLookFullWindow"><br/>';

echo "</td>";
echo "</tr>";


echo "<tr class='cg_image_view_background_style'>";
echo "<td style='padding-top: 10px;'>";
echo 'Image view background bright style:<br>';
echo 'Image view background dark style:';
echo "</td>";

if(empty($jsonOptions[$GalleryID.'-nv'])){
    $GalleryStyleCenterBlackChecked = 'checked';
}else{
    if(empty($jsonOptions[$GalleryID.'-nv']['visual']['GalleryStyle'])){
        $GalleryStyleCenterBlackChecked = 'checked';
    }else{
        $GalleryStyleCenterBlackChecked = ($jsonOptions[$GalleryID.'-nv']['visual']['GalleryStyle']=='center-black') ? 'checked' : '';
    }
}

if(empty($jsonOptions[$GalleryID.'-nv'])){
    $GalleryStyleCenterWhiteChecked = '';
}else{
    if(empty($jsonOptions[$GalleryID.'-nv']['visual']['GalleryStyle'])){
        $GalleryStyleCenterWhiteChecked = '';
    }else{
        $GalleryStyleCenterWhiteChecked = ($jsonOptions[$GalleryID.'-nv']['visual']['GalleryStyle']=='center-white') ? 'checked' : '';
    }
}

echo "<td style='padding-top: 10px;'>";
echo '<input type="radio"  name="multiple-pics[cg_gallery_no_voting][visual][GalleryStyle]"  ' . $GalleryStyleCenterWhiteChecked . ' class="GalleryStyle" value="center-white" ><br/>';
echo '<input type="radio"  name="multiple-pics[cg_gallery_no_voting][visual][GalleryStyle]" ' . $GalleryStyleCenterBlackChecked . ' class="GalleryStyle" value="center-black" ><br/>';
echo "</td>";
echo "</tr>";

echo "<tr>";
echo "<td>";
echo 'Slide effect horizontal:<br/>';
echo 'Slide effect vertical:<br/>';

echo "</td>";

echo "<td>";

$SlideTransitionChecked = ($jsonOptions[$GalleryID.'-nv']['pro']['SlideTransition']=='translateX') ?  'checked' :  '';
echo '<input type="radio" name="multiple-pics[cg_gallery_no_voting][pro][SlideTransition]" '.$SlideTransitionChecked.' class="SlideHorizontal" value="translateX" /><br/>';
$SlideTransitionChecked = ($jsonOptions[$GalleryID.'-nv']['pro']['SlideTransition']=='slideDown') ?  'checked' :  '';
echo '<input type="radio" name="multiple-pics[cg_gallery_no_voting][pro][SlideTransition]" '.$SlideTransitionChecked.' class="SlideVertical" value="slideDown" /><br/>';

echo "</td>";
echo "</tr>";


echo "<tr>";
echo "<td>";
echo '<p>Start gallery full window view<br> as slide out by clicking an image:<br><strong>(Will not start automatically full window<br>
when clicking image in slider view.)</strong></p>';
echo "</td>";

echo "<td>";
//echo "source:".$OriginalSourceLinkInSlider;
echo '<input type="checkbox" name="multiple-pics[cg_gallery_no_voting][general][FullSizeSlideOutStart]" checked="' . $jsonOptions[$GalleryID.'-nv']['general']['FullSizeSlideOutStart'] . '" class="cg_shortcode_checkbox FullSizeSlideOutStart"><br/>';
echo "</td>";
echo "</tr>";


echo "<tr>";

if(function_exists('exif_read_data')){


    echo "<td>";
    echo '<p>Show EXIF data:</p>';
    echo "</td>";

    echo "<td>";
    echo '<input type="checkbox" name="multiple-pics[cg_gallery_no_voting][pro][ShowExif]" checked="' . $jsonOptions[$GalleryID.'-nv']['pro']['ShowExif'] . '" class="cg_shortcode_checkbox ShowExif"><br/>';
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

$jsonOptions[$GalleryID.'-nv']['visual']['ImageViewFullWindow'] = (!isset($jsonOptions[$GalleryID.'-nv']['visual']['ImageViewFullWindow'])) ? 1 : $jsonOptions[$GalleryID.'-nv']['visual']['ImageViewFullWindow'];

echo "<td>";
echo '<input type="checkbox" name="multiple-pics[cg_gallery_no_voting][visual][ImageViewFullWindow]" checked="' . $jsonOptions[$GalleryID.'-nv']['visual']['ImageViewFullWindow'] . '" class="cg_shortcode_checkbox ImageViewFullWindow"><br/>';
echo "</td>";
echo "</tr>";

echo "<tr>";
echo "<td>";
echo '<p>Enable full screen button:<br>
<strong>(Will appear when joining full window)</strong></p>';
echo "</td>";

$jsonOptions[$GalleryID.'-nv']['visual']['ImageViewFullScreen'] = (!isset($jsonOptions[$GalleryID.'-nv']['visual']['ImageViewFullScreen'])) ? 1 : $jsonOptions[$GalleryID.'-nv']['visual']['ImageViewFullScreen'];

echo "<td>";
echo '<input type="checkbox" name="multiple-pics[cg_gallery_no_voting][visual][ImageViewFullScreen]" checked="' . $jsonOptions[$GalleryID.'-nv']['visual']['ImageViewFullScreen'] . '" class="cg_shortcode_checkbox ImageViewFullScreen"><br/>';
echo "</td>";
echo "</tr>";

echo "<tr>";
echo "<td>";
echo '<p>Download button original image source:</p>';
echo "</td>";

echo "<td>";
//echo "source:".$OriginalSourceLinkInSlider;
echo '<input type="checkbox" name="multiple-pics[cg_gallery_no_voting][visual][OriginalSourceLinkInSlider]" checked="' . $jsonOptions[$GalleryID.'-nv']['visual']['OriginalSourceLinkInSlider'] . '" class="cg_shortcode_checkbox OriginalSourceLinkInSlider"><br/>';
echo "</td>";
echo "</tr>";

echo "<tr>";
echo "<td>";
echo '<p>Show Nickname who uploaded image:<br>(If a registered user uploaded an image)</p>';
echo "</td>";

echo "<td>";
//echo "source:".$OriginalSourceLinkInSlider;
echo '<input type="checkbox" class="'.$cgProFalse.' cg_shortcode_checkbox ShowNickname" name="multiple-pics[cg_gallery_no_voting][pro][ShowNickname]" checked="' . $jsonOptions[$GalleryID.'-nv']['pro']['ShowNickname'] . '" > '.$cgProFalseText.'<br/>';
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
echo '<input type="radio" name="multiple-pics[cg_gallery_no_voting][general][FullSizeImageOutGallery]" checked="' . $jsonOptions[$GalleryID.'-nv']['general']['FullSizeImageOutGallery'] . '" class="FullSizeImageOutGallery"><br/>';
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
echo '<input type="checkbox" name="multiple-pics[cg_gallery_no_voting][general][ScaleOnly]" checked="' . $jsonOptions[$GalleryID.'-nv']['general']['ScaleOnly'] . '" class="cg_shortcode_checkbox ScaleWidthGalery"><br/>';
echo "</td>";


echo "</tr>";

echo "<tr style='display:none;'>";

echo "<td>";
echo '<p>Scale and cut:</p>';
echo "</td>";
echo "<td>";
echo '<input type="checkbox" name="multiple-pics[cg_gallery_no_voting][general][ScaleAndCut]" checked="' . $jsonOptions[$GalleryID.'-nv']['general']['ScaleAndCut'] . '" class="cg_shortcode_checkbox ScaleSizesGalery"><br/>';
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
echo '<input type="radio" name="multiple-pics[cg_gallery_no_voting][general][OnlyGalleryView]" checked="' . $jsonOptions[$GalleryID.'-nv']['general']['OnlyGalleryView'] . '" class="OnlyGalleryView"><br/>';
echo "</td>";
echo "</tr>";

echo "</table>";

echo "</div>";
