<?php

echo "<div class='td_gallery_info_content'>";

echo "<div class='td_gallery_info_shortcode'>
<div class='td_gallery_info_name' style='border-bottom: none;'><div>Gallery name<br><div class='td_gallery_info_name_span'><span class='td_gallery_info_name_span_bold'>$GalleryName</span></div></div><a class='td_gallery_info_name_edit_link cg_load_backend_link' href=\"?page=".cg_get_version()."/index.php&edit_options=true&option_id=".$galeryNR."&cg_go_to=cgEditGalleryNameLink\" ><div class='td_gallery_info_name_edit cg_shortcode_copy cg_shortcode_copy_gallery cg_tooltip'></div></a></div>
</div>";

echo "</div>";


echo "<div class='td_gallery_info_content'>";

echo "<div class='td_gallery_info_shortcode td_gallery_info_shortcode_pro' >
$cgProVersionLink
</div>";



echo "<div class='td_gallery_info_shortcode'>
    <div>
      <div class='td_gallery_info_name_title'>Main gallery</div>
      <div class='td_gallery_info_name_span'>[cg_gallery id=\"".$galeryNR."\"]</div>
        <div>
            <span class=\"cg-info-icon\">read info</span>
            <span class=\"cg-info-container cg-info-container-gallery-user\" style=\"display: none;top:67px;\">All images are visible<br>All configured options are active<br>Voting is possible
            <br>Can be added multiple times on a page with different id’s</span>
        </div>
    </div>
    <div class='td_gallery_info_shortcode_edit cg_shortcode_copy cg_shortcode_copy_gallery cg_tooltip'></div>
</div>";

echo "</div>";

echo "<div class='td_gallery_info_content'>";

echo "<div class='td_gallery_info_shortcode' style='border-bottom: thin solid black;'>
    <div>
     <div class='td_gallery_info_name_title'>Upload form</div>
    <div class='td_gallery_info_name_span'>[cg_users_upload id=\"".$galeryNR."\"]</div>
        <div>
            <span class=\"cg-info-icon\">read info</span>
    <span class=\"cg-info-container cg-info-container-gallery-user\" style=\"display: none;top:67px;\">Displays upload form<br><strong>Can only be added once on a page</strong></span>
        </div>
    </div>
    <div class='td_gallery_info_shortcode_edit cg_shortcode_copy cg_shortcode_copy_gallery cg_tooltip'></div>
</div>";

echo "<div class='td_gallery_info_shortcode'>
    <div>
     <div class='td_gallery_info_name_title'>Logged in user images only</div>
    <div class='td_gallery_info_name_span'>[cg_gallery_user id=\"".$galeryNR."\"]</div>
        <div>
            <span class=\"cg-info-icon\">read info</span>
            <span class=\"cg-info-container cg-info-container-gallery-user\" style=\"display: none;top:67px;\">Display only uploaded images of logged in user
            <br>Voting is not possible<br>Show always all votes<br>\"Hide until vote\" and \"Show only user votes\" options are disabled<br>\"Delete votes\" is not possible<br>User can delete own images if they are activated
            <br><strong>User can edit edit image fields information if<br>\"Show as info in single view\" or \"Show as title in gallery\"<br>for a field is activated.</strong>
            <br>Can be added multiple times on a page with different id’s
            <br><b>\"Delete by frontend user deleted images from storage also\"</b> option<br>can be configured in \"Upload options\"
            </span>
        </div>
    </div>
    <div class='td_gallery_info_shortcode_edit cg_shortcode_copy cg_shortcode_copy_gallery cg_tooltip'></div>
</div>";


echo "</div>";

echo "<div class='td_gallery_info_content'>";


echo "<div class='td_gallery_info_shortcode'>
    <div>
         <div class='td_gallery_info_name_title'>Registration form</div>
    <div class='td_gallery_info_name_span'>[cg_users_reg id=\"".$galeryNR."\"]</div>
        <div>
            <span class=\"cg-info-icon\">read info</span>
<span class=\"cg-info-container cg-info-container-gallery-user\" style=\"display: none;top:67px;\">Displays registration form<br><strong>Can only be added once on a page</strong></span>
        </div>
    </div>
    <div class='td_gallery_info_shortcode_edit cg_shortcode_copy cg_shortcode_copy_gallery cg_tooltip'></div>
</div>";


echo "<div class='td_gallery_info_shortcode'>
    <div>
     <div class='td_gallery_info_name_title'>Gallery without voting</div>
    <div class='td_gallery_info_name_span'>[cg_gallery_no_voting id=\"".$galeryNR."\"]</div>
        <div>
            <span class=\"cg-info-icon\">read info</span>
            <span class=\"cg-info-container cg-info-container-gallery-user\" style=\"display: none;top:67px;\">All images are visible<br>Voting, sort by voting and preselect by voting is not possible and not visible<br>Not visible by default but can be make visible in \"Gallery view options\"<br>Can be used as normal gallery without voting
            <br>Can be added multiple times on a page with different id’s</span>
        </div>
    </div>
    <div class='td_gallery_info_shortcode_edit cg_shortcode_copy cg_shortcode_copy_gallery cg_tooltip'></div>
</div>";


echo "</div>";

echo "<div class='td_gallery_info_content' style='border-right: none;'>";


echo "<div class='td_gallery_info_shortcode'  >
    <div>
        <div class='td_gallery_info_name_title'>User login</div>
    <div class='td_gallery_info_name_span'>[cg_users_login id=\"".$galeryNR."\"]</div>
        <div>
            <span class=\"cg-info-icon\">read info</span>
<span class=\"cg-info-container cg-info-container-gallery-user\" style=\"display: none;top:67px;\">Displays login form<br><strong>Can only be added once on a page</strong></span>
        </div>
    </div>
    <div class='td_gallery_info_shortcode_edit cg_shortcode_copy cg_shortcode_copy_gallery cg_tooltip'></div>
</div>";


echo "<div class='td_gallery_info_shortcode' >
    <div>
         <div class='td_gallery_info_name_title'>Gallery of selected winners</div>
    <div class='td_gallery_info_name_span'>[cg_gallery_winner id=\"".$galeryNR."\"]</div>
        <div>
            <span class=\"cg-info-icon\">read info</span>
            <span class=\"cg-info-container cg-info-container-gallery-user\" style=\"display: none;top:67px;\">Only images which are marked as winner will be displayed<br>Total voting is visible<br>Star voting is not possible<br>\"Hide until vote\" and \"Show only user votes\" options are disabled<br>\"Delete votes\" is not possible<br>\"In gallery upload form button\" is not available<br>Facebook like button voting is still possible because<br>can not be avoided technically</span>
        </div>
    </div>
    <div class='td_gallery_info_shortcode_edit cg_shortcode_copy cg_shortcode_copy_gallery cg_tooltip'></div>
</div>";

echo "</div>";

?>