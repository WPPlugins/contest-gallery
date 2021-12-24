<?php

$beforeSinceV14Disabled = '';
$beforeSinceV14Explanation = '';

if(intval($galleryDbVersion)<14){
    $beforeSinceV14Disabled = 'cg_disabled';
    $beforeSinceV14Explanation =  <<<HEREDOC
        <br><br><strong><span class="cg_color_red">NOTE:</span> "Contest Gallery User since v14" user role group and this translations<br>are available only for galleries created or copied in plugin version 14 or higher</strong>
HEREDOC;
}

echo <<<HEREDOC
<div class='cg_view_options_rows_container'>
         <p class='cg_view_options_rows_container_title'>Logged in user menu bar and edit profile area<br>This translations will be used only for "Contest Gallery User since v14" roles$beforeSinceV14Explanation</p>
HEREDOC;

echo <<<HEREDOC
      <div class='cg_view_options_row' >
            <div class='cg_view_option cg_view_option_full_width $beforeSinceV14Disabled' >
                <div class='cg_view_option_title'>
                    <p>$language_Account$cgShortcodeCopy</span></p>
                </div>
                <div class='cg_view_option_input'>
                    <input type="text" name="translations[general][$l_Account]" maxlength="100" value="$translations[$l_Account]">
                    </div>
                </div>
      </div>
      <div class='cg_view_options_row' >
            <div class='cg_view_option cg_view_option_full_width cg_border_top_none $beforeSinceV14Disabled' >
                <div class='cg_view_option_title'>
                    <p>$language_EditProfile$cgShortcodeCopy</span></p>
                </div>
                <div class='cg_view_option_input'>
                    <input type="text" name="translations[general][$l_EditProfile]" maxlength="100" value="$translations[$l_EditProfile]">
                    </div>
                </div>
      </div>
      <div class='cg_view_options_row' >
            <div class='cg_view_option cg_view_option_full_width cg_border_top_none $beforeSinceV14Disabled' >
                <div class='cg_view_option_title'>
                    <p>$language_LogOut$cgShortcodeCopy</span></p>
                </div>
                <div class='cg_view_option_input'>
                    <input type="text" name="translations[general][$l_LogOut]" maxlength="100" value="$translations[$l_LogOut]">
                    </div>
                </div>
      </div>
      <div class='cg_view_options_row' >
            <div class='cg_view_option cg_view_option_full_width cg_border_top_none $beforeSinceV14Disabled' >
                <div class='cg_view_option_title'>
                    <p>$language_BackToGallery$cgShortcodeCopy</span></p>
                </div>
                <div class='cg_view_option_input'>
                    <input type="text" name="translations[general][$l_BackToGallery]" maxlength="100" value="$translations[$l_BackToGallery]">
                    </div>
                </div>
      </div>
HEREDOC;

echo <<<HEREDOC
</div>
HEREDOC;
// take care next row has to be after HEREDOC in file end
