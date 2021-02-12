<?php

echo '<div  class="cg_view cgSinglePicOptions cg_short_code_single_pic_configuration_cg_gallery_container cg_short_code_single_pic_configuration_container cgViewHelper2">';

echo "<table>";

echo "<tr><td colspan='2'>";
echo '<p><b><u>Gallery slide out,  slider view or blog view</u></b></p>';
echo "</td>";
echo "</tr>";

echo "<tr>";
echo "<td>";
echo 'View images as gallery slide out:<br>';
echo 'View images as full window slider:<br>';
echo 'View images as full window blog view:';
echo "</td>";

echo "<td>";
echo '<input type="radio" name="AllowGalleryScript" ' . $AllowGalleryScript . ' class="AllowGalleryScript"><br/>';
echo '<input type="radio" name="SliderFullWindow" ' . $SliderFullWindow . ' class="SliderFullWindow"><br/>';
echo '<input type="radio" name="BlogLookFullWindow" ' . $BlogLookFullWindow . ' class="BlogLookFullWindow"><br/>';
echo "</td>";
echo "</tr>";

echo "<tr class='cg_image_view_background_style'>";
echo "<td style='padding-top: 6px;'>";
echo 'Image view background bright style:<br>';
echo 'Image view background dark style:';
echo "</td>";

echo "<td style='padding-top: 10px;'>";
echo '<input type="radio" name="GalleryStyle" ' . $GalleryStyleCenterWhiteChecked . ' class="GalleryStyle" value="center-white" ><br/>';
echo '<input type="radio" name="GalleryStyle" ' . $GalleryStyleCenterBlackChecked . ' class="GalleryStyle" value="center-black" ><br/>';
echo "</td>";
echo "</tr>";


echo "<tr>";
echo "<td>";
echo 'Slide effect horizontal:<br/>';
echo 'Slide effect vertical:<br/>';

echo "</td>";

echo "<td style='padding-top: 13px;'>";
echo '<input type="radio" name="SlideTransition" '.$SlideHorizontal.'  class="SlideHorizontal" value="translateX" /><br/>';
echo '<input type="radio" name="SlideTransition" '.$SlideVertical.' class="SlideVertical" value="slideDown" /><br/>';

echo "</td>";
echo "</tr>";


echo "<tr>";
echo "<td>";
echo '<p>Start gallery full window view<br> as slide out by clicking an image:<br><strong>(Will not start automatically full window<br>
when clicking image in slider view.)</strong></p>';
echo "</td>";

echo "<td>";
//echo "source:".$OriginalSourceLinkInSlider;
echo '<input type="checkbox" name="FullSizeSlideOutStart" ' . $FullSizeSlideOutStart . ' class="FullSizeSlideOutStart"><br/>';
echo "</td>";
echo "</tr>";

echo "<tr>";

if(function_exists('exif_read_data')){


    echo "<td>";
    echo '<p>Show EXIF data:</p>';
    echo "</td>";

    echo "<td>";
    echo '<input type="checkbox" name="ShowExif" ' . $ShowExif . ' class="ShowExif"><br/>';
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

echo "<td>";
echo '<input type="checkbox" name="ImageViewFullWindow" ' . $ImageViewFullWindow . ' class="ImageViewFullWindow"><br/>';
echo "</td>";
echo "</tr>";

echo "<tr>";
echo "<td>";
echo '<p>Enable full screen button:<br>
<strong>(Will appear when joining full window)</strong></p>';
echo "</td>";

echo "<td>";
echo '<input type="checkbox" name="ImageViewFullScreen" ' . $ImageViewFullScreen . ' class="ImageViewFullScreen"><br/>';
echo "</td>";
echo "</tr>";

echo "<tr>";
echo "<td>";
echo '<p>Download button original image source:</p>';
echo "</td>";

echo "<td>";
//echo "source:".$OriginalSourceLinkInSlider;
echo '<input type="checkbox" name="OriginalSourceLinkInSlider" ' . $OriginalSourceLinkInSlider . ' class="OriginalSourceLinkInSlider"><br/>';
echo "</td>";
echo "</tr>";

echo "<tr>";
echo "<td>";
echo '<p>Show Nickname who uploaded image:<br>(If a registered user uploaded an image)</p>';
echo "</td>";

echo "<td>";
//echo "source:".$OriginalSourceLinkInSlider;
echo '<input type="checkbox" class="'.$cgProFalse.' ShowNickname" name="ShowNickname" ' . $ShowNickname . ' > '.$cgProFalseText.'<br/>';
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
echo '<input type="radio" name="FullSizeImageOutGallery" ' . $FullSizeImageOutGallery . ' class="FullSizeImageOutGallery"><br/>';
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
echo '<input type="checkbox" name="ScaleWidthGalery" ' . $ScaleOnly . ' class="ScaleWidthGalery"><br/>';
echo "</td>";



echo "</tr>";

echo "<tr style='display:none;'>";

echo "<td>";
echo '<p>Scale and cut:</p>';
echo "</td>";
echo "<td>";
echo '<input type="checkbox" name="ScaleSizesGalery" ' . $ScaleAndCut . ' class="ScaleSizesGalery"><br/>';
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
echo '<input type="radio" name="OnlyGalleryView" ' . $OnlyGalleryView . ' class="OnlyGalleryView"><br/>';
echo "</td>";
echo "</tr>";

echo "</table>";

echo "</div>";
