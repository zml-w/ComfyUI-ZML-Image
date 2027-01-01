<div align="center">
  
## 🌐 Language / Languages / Idiomas

[中文](README.md) | [English](README_EN.md) | [Español](README_ES.md)

</div>

> [!NOTE]
> **About AI translation**: The built-in English and Spanish UI translations in this node pack are AI-generated and may contain inaccuracies or omissions. Feedback and corrections are welcome. If you need other languages, let the author know (open an issue or leave a message); more will be added when time permits.
>
> English and Spanish translations are now built into the node pack, so the separate `ZZZ_ZML_English_Patch` patch is no longer needed.


## 💕A quick introduction to the nodes:
**This is a feature-rich collection of ComfyUI custom nodes, with 160+ nodes in total covering many areas—it is no longer just about images.**

**The nodes have very low environment requirements and will not break your ComfyUI setup.**

`I develop these based on my own needs. Nodes I use often are well polished, while nodes I rarely use may have some bugs... There are too many nodes for one person to keep up with. If you find a bug, feel free to open an issue; I'll try to fix it when I have time. Of course, you can also try fixing it yourself, and submit a pull request with your fix!`

`To make them easier to find, all node names start with "ZML_", and all nodes are placed in the subcategory "ZML_Image" under ComfyUI's official "image" category.`

## ✨Release Notes

> ### Latest update: **2027.01.01**
>
> - #### Added built-in English and Spanish UI translations: they cover node names, input/output labels, tooltips, toggle text, dropdown option labels, placeholder hints, categories, and some JS-drawn UI text. No separate translation patch is needed anymore.
> - #### English and Spanish translations are AI-generated and may contain inaccuracies or omissions; feedback and corrections are welcome. If you need other languages, let the author know and more will be added when time permits.
> - #### Fixed an issue where some JS-drawn UI text was not translated when updated dynamically.
>
> 🎉 **Happy New Year to everyone!**

<details>
<summary>Click to view more past updates</summary>

> ### Update date: **2026.12.29**
>

> - #### Thanks to [Livio Victoriano (Gammaeater)](https://github.com/Gammaeater) for reporting the security vulnerability in [issue #27](https://github.com/zml-w/ComfyUI-ZML-Image/issues/27); it has now been fixed.
>
> - #### ⚠️ **Users who have deployed ComfyUI on a server or exposed it to the public internet should update promptly.**
>
> - #### Added the ZML_XY_LoRA Loader V4 node: choose 1–30 LoRAs freely via "LoRA Count" (the selection list is at the bottom of the node and shown dynamically), with a "Weight Compare" toggle to switch between two modes:
>
>   * Weight comparison on: compare LoRA × weight (number of weights / start value / end value), using a fixed prompt throughout.
>
>   * Weight comparison off: compare LoRA × prompt variable (following V3's fixed prompt + multi-line variable prompts), using a fixed weight for all LoRAs.
>
>   * Supports comparisons without LoRAs, XY swapping, and outputs the model list, conditioning list, and chart info; can connect to the XY chart stitching node.
>
> - #### Save Image V2 now supports saving metadata in formats other than PNG: JPG/JPEG/WEBP/TIFF write workflow and prompt information via EXIF, while BMP is not supported. When "Clear Metadata" is enabled, no metadata is written in any format.
>
> - #### Removed the nunchaku LoRA loader node.
>
> - #### Fixed the ComfyUI deprecation warning caused by the frontend importing the legacy `/scripts/ui.js`; it now uses `window.comfyAPI.ui`.
>
> - #### Updated the XY chart workflow to include the XY LoRA Loader V4 and Preset Resolution V3 nodes.
>
> - #### Cleaned up code formatting: split 54 cases of multiple statements on one line separated by semicolons (E702) in `zml_parallel_nodes.py`, `zml_resolution_nodes.py`, `zml_review_nodes.py`, and `zml_text_annotation.py`, eliminating Comfy Registry publishing validation warnings.
>
> - #### Removed some preset text files (`Preset LoRA`, `Preset text/text_v3.json`).
>
> - #### Improved release configuration: completed the dependency list in `pyproject.toml`, removed the `includes` configuration, and added comments explaining the environment that must be prepared before release.

> ### Update date: **2026.06.17**
>

> - #### Merged the bug fixes submitted in https://github.com/zml-w/ComfyUI-ZML-Image/pull/19 and https://github.com/zml-w/ComfyUI-ZML-Image/pull/20. Thanks to the contributors.
>
> - #### Fixed known issues.

> ### Update date: **2026.04.20**
>

> - #### Merged the bug fixes submitted in https://github.com/zml-w/ComfyUI-ZML-Image/pull/18. Thanks to the contributors.
>
> - #### Added NovelAI-related nodes made by [Hanzhihu](https://github.com/Hanzhihu), still to be improved.
>
> - #### Fixed known bugs.
>
> - #### Added two useful nodes: Get Node Code and Print Python Path. The former lets you view the source code of other nodes, and the latter prints ComfyUI's Python path (sometimes very useful!).
>
> - #### Added a layer separation node: input an image with a transparent or solid-color background, and the node separates disconnected pixels—for example, a three-view image cut out from a white background is split into three separate views.
>
> - #### Updated the Preset Resolution V3 node: you can now create independent preset resolutions for each model, so SDXL presets and those of other models no longer all crowd together.
>
> - #### Added notification nodes for in-ComfyUI notifications and system notifications, with audio too.
>
> - #### Added optional input sockets to the Text Input node, added a Batch to List node, updated the Crop Image node, switched the LLM nodes to the openai library, and added a Grid Split node.

> ### Update date: **2026.03.29**
>

> - #### Added mouse-hover image previews to the Powerful LoRA Loader, compatible with info files stored in the same directory as the LoRA.
>
> - #### Added the Little Tomato obfuscation node. I'm not sure who the original author is, but it should be open source (I've seen the source files in many places; I made this to adapt it more conveniently). If there is a problem, contact me and I'll remove it.
>
> - #### Added a node to free VRAM and RAM.

> ### Update date: **2026.03.12**
>

> - #### Fixed some bugs, added a few new nodes, and updated some nodes.

> ### Update date: **2026.01.15**
>

> - #### Fixed some bugs.
>
> - #### Upgraded the http node, modeled after n8n, with about 80% similarity.
>
> - #### Added a LoRA_V3 node to the XY Chart, which can test LoRA effects using the same multiple prompts.
>
> - #### New category "Subworkflow", mainly to solve ComfyUI's lack of multithreaded parallelism. For now it can only be used with API nodes or workflows that don't need model loading and only do simple logic (for example, 32 threads in parallel adding watermarks to images, or 8 threads in parallel calling Nano Banana to edit images).

> ### Update date: **2025.12.28**
>

> - #### Updated about ten nodes and fixed some bugs.
>
> - #### The input sockets of the Unify Resolution node are now dynamic, and it supports processing lists.
>
> - #### The Bridge Preview Image node gained the same temporary buffering count feature as the Preview Image node.
>
> - #### New category "Sampler-related". It started because Efficiency Sampler didn't work well with my Bridge Preview Image node, so I borrowed some of its code for hijacking ComfyUI's preview. Then I thought, since I'd started, I might as well make a whole set.
>
>   * Borrowed the seed method and preview implementation from the [Efficiency Sampler](https://github.com/jags111/efficiency-nodes-comfyui).
>  
>   * Borrowed the GPU noise method from [SMZ](https://github.com/shiimizu/ComfyUI_smZNodes).
>  
>   * Borrowed the dynamic video preview method from the [Video nodes](https://github.com/Kosinkadink/ComfyUI-VideoHelperSuite).
>  
>   * Added a CLIP Encode node. Besides outputting conditioning vectors, it also outputs a string list for the sampler.
>
>   * Added a Save Image (A1111 Metadata) node. Generation parameters come from the sampler node, and LoRA info comes from the Powerful LoRA Loader. Prompts can be obtained in three ways: 1. from the Save Image node; 2. if the Save Image node is empty, from the CLIP Encode node; 3. if ZML's CLIP Encode node isn't used, the sampler node traces workflow connections to find the prompts—if the workflow is too complex, it may fail to find them.
>
>   * Added a series of script nodes: Dynamic CFG, Add Extra Noise, Brightness/Contrast, and Sharpen/Blur. You can choose to insert these adjustments during sampling. Here are some simple test images:
>
>   <img width="3196" height="1308" alt="1" src="https://github.com/user-attachments/assets/4943ba29-fb54-4c41-be6c-8f3e3cb5c508" />
>   <img width="4132" height="1001" alt="2" src="https://github.com/user-attachments/assets/a45cdde6-0db5-48d2-9766-532e80366b63" />


> ### Update date: **2025.12.17**
>

> - #### Updated about twenty nodes and fixed some bugs.
>
> - #### Discovered ComfyUI can automatically process multiple items like n8n (they are lists in ComfyUI), so I made many nodes that output lists.
>
> - #### New "XYZ" category: supports XY charts for LoRAs of any model, prompt-testing XY charts, and charts for testing steps and CFG.
>
> - #### New "http" category, letting users customize HTTP requests.
>
> - #### Upgraded the LLM nodes.
>

> ### Update date: **2025.12.03**
>

> - #### Updated about ten nodes and fixed some bugs. I'm too lazy to introduce them one by one.
>
> - #### Built a set of LLM nodes with customizable models and structured output support. API keys are stored in browser cache, so sharing a workflow won't include your API key. You can quickly learn about the LLM-related nodes in "Image display updates".
>

> ### Update date: **2025.11.16**
>

> - #### Text Select V3 added a "folder dropdown selection" mode to Lock mode. When enabled, you can select from text boxes enabled in a folder via dropdown, similar to those pure-Python preset text nodes.
>
> - #### Added a node that loads LoRAs from a path: it can load LoRAs from folders at any path, and you can choose which LoRA to use by index. Paired with some integer nodes, you can load LoRAs in order or randomly.
>

> ### Update date: **2025.11.09**
>

> - #### Fixed some small bugs.
>
> - #### The Drawing node's auto-fit animation now caches the previous auto-fit size if the input image hasn't updated, so reopening it doesn't reload.
>
> - #### Tagged Image V2 fixed the inability to edit text blocks and added style switch buttons, so it is no longer just thumbnails.
>

> ### Update date: **2025.11.06**
>

> - #### Fixed bugs in the Text Image node.
>
> - #### Turned [Miaokao's](https://civitai.com/user/MIAOKA) handy little tool into the Filter Prompts V2 node.
>

> ### Update date: **2025.10.31**
>

> - #### Renamed Load Image from Path V2 to Tagged Image Loader V2, and added a button at the top-left of thumbnails for real-time text-block editing.
>
> - #### Improved the Text Image node's handling when not enough separators are allocated in multi-image mode.
>
> - #### Fixed the Preset Resolution node re-outputting a new latent every time even when random mode wasn't enabled.
>
> - #### Made the Drawing node's auto-fit animation optional.
>


> ### Update date: **2025.10.28**
>

> - #### Improved the Text Image node's functionality.
>
> - #### Improved the Load Image from Path V2 node's functionality.
>
> - #### Found some free, commercially usable font files online.
>
> ### Update date: **2025.10.19**
>

> - #### Added Switch Output - Five, Operation Judgment, and Downstream Node Switch nodes.
>
> - #### Bridge Preview Image gained a disable-output toggle; when enabled, downstream nodes are not executed.
>
> - #### Added Merge Text (Dynamic), with one socket by default; connecting one automatically shows a second.
>
> - #### Changed the Text Image node: the old multi-image mode incremented numbers like an XY table, which had too few use cases. Changed the keyword to "#-#" as the separator between multi-image texts; see the node's help output for more details.
>
> - #### Improved Tagged Prompts translation and search logic, and added three txt files for searching and translating prompts.
>

> ### Update date: **2025.10.16**
>

> - #### Modified the Image Classification and Image Pause nodes and removed the separator. Unselected sockets now output nothing at all—problem perfectly solved!
>
> - #### Added Preview Image node, which can buffer images. For example, set to 3 and the node only updates after three inputs; before reaching the count, it displays previous and current input images together.
>
> - #### Added Boolean Invert node.
>
> - #### Added Equality Check node: set target A, compare B, C, D, and E with A; each match adds 1, and finally outputs an integer.
>
> - #### Added Switch Anything and Switch Anything - Five nodes: any input, any output, selecting output values by index.
>
> - #### Added Switch Output node: input one value and choose whether it goes to output socket 1 or 2.
>

> ### Update date: **2025.10.13**
>

> - #### Text Select V3 updated.
>
>   * Added an optional text input socket for easy chaining.
>  
>   * Supports randomly outputting a selected text.
>  
>   * Supports saving the node's folder to presets in one click.
>  
>   * Supports custom colors for enabled states, and restoring the default color.
>  
>   * Lock mode not only disables sorting but also editing. In Lock mode, clicking anywhere in a text box opens or closes it—no need to click that tiny button—and enabled text boxes get a colored border.
>
> - #### Powerful LoRA Loader updated.
>
>   * Supports custom colors for enabled states, and restoring the default color.
>  
>   * Lock mode disables editing LoRA and text; only weights and LoRA toggles can be adjusted. In Lock mode, clicking anywhere in a LoRA box toggles it—no need to click that tiny button—and enabled LoRA boxes get a colored border.
>  
>   * Supports preset LoRA folders: save all LoRAs in a node folder to presets in one click. This saves all "LoRA weight name custom text" entries in the folder to a local json; click the preset UI when needed to send the saved presets directly into the node.
>  
>   * Previously, if you changed a selected LoRA's location so the backend couldn't find it, no error was raised. Now error reporting has been added and identifies which LoRA the backend couldn't find.


> ### Update date: **2025.10.08**
>

> - #### Added Int to Float and Int to Bool nodes; removed the int and float outputs from the Dual Int V3 node.
>
> - #### Added Text Select V4 node: it has five text boxes, but the other four are hidden and only one is shown; switch the currently displayed text box via the number below the node.
>
> - #### In the batch load LoRA page of the Powerful LoRA node, the "Play All MP4" button in the top-right corner was changed to "Add Text". When enabled, adding a LoRA can send the LoRA's txt content to the LoRA's custom text box.
>
>   * Improved the folder structure: folders are all on the left, the right side shows the LoRA list, and folder search is supported.

> ### Update date: **2025.10.05**
>

> - #### Added Mask Outline node.
>
> - #### Added comments to both the txt editing UI and the custom text editing UI of the Powerful LoRA node. txt and log files can now be edited directly even without a preview image, though I still recommend manually creating a preview image for each; the companion repository has an exe that explains batch downloading.
>
> - #### Image Pause & Select node added Single Image mode, letting you view one image alone and switch to other images via buttons, making differences between images easier to observe.
>
> - #### Tagged Prompts node supports translating from a local dictionary and added prompt search; you can search by entering either Chinese or English.
>
> - #### Panorama Preview node added flat preview functionality.
>

> ### Update date: **2025.10.01**
>

> - #### Improved the user experience of the Image Deformation node.
>
> - #### Added Boolean Switch node, using JS to implement an infinitely scalable boolean switch with two styles: bar slider and square button.
>
> - #### Added Image Select node: input 1–5 images and output by index or randomly.
>
> - #### Mask Censor and YOLO Censor nodes now support alpha channels. YOLO Censor added Detection Mode: when enabled, if YOLO detects a target, it directly outputs the covered image. This can be used to detect NSFW images—if there is one, don't output it. Combined with the random function of Image Select, you can randomly output safe images.
>
> - #### Added Load Image from Path v2 node, with the same function as Tagged Image Select: choose an image then output it. This node doesn't need to open a UI, but it doesn't support previewing subfolders; suitable for folders with a small number of images.
>
> - #### Major update to the Image Pause node, renamed Image Pause & Select. It accepts multiple batches of images, which are displayed inside the node; you can freely assign each image to an output socket, and images not assigned to a socket are not output.
>   
>   * Because multiple batch inputs are supported, to leave enough time for selection I removed the previous custom time feature; output now happens only after manually clicking the output button.
>     
>   * The node can be used with the Unify Image Resolution node: input 1–5 images of different resolutions, then manually choose whether to upscale, save, or discard.
>

> ### Update date: **2025.09.28**
>

> - #### Fixed the version error in the Visual Color Grading node and repaired all its features. After testing, all features work properly; also improved UX and UI layout.
>
> - #### Slightly modified the Save Image and Text to Format nodes.
>
> - #### Fixed abnormal font size display in the Text Image node when a large amount of English is entered.
>

> ### Update date: **2025.09.26**
>

> - #### Removed the Merge Identical Prompts node; merged its functionality into the Text to Format node.
>
> - #### Added Image Encryption node.
>
> - #### Added Image Watermark node.
>
> - #### Text Select V3, Preset Text UI page: fixed the bug where folders expanded automatically, and supports sending a folder to the node in one click.
>
> - #### Tagged Image Select node: added a selected-preview UI to view and manage all selected images; added a fixed-position button and a text-block output button. When off, text in the text box is not output. Can view images in subfolders without entering them, convenient for switching subfolders (currently only works for subfolders under the root directory).
>
> - #### Powerful LoRA Loader node: fixed known bugs and added a compact-mode layout without custom text or custom names, more or less completing the original goal (combining pysss and RG features in one).
>

> ### Update date: **2025.09.21**
>

> - #### Fixed the Drawing node bug where the brush displayed abnormally after zooming the view; added a default image to the Drawing node.
>
> - #### Text Select V3, Preset Text UI: supports storing texts in folders.
>
> - #### Text to Format node added a "Comma Append Newline" option.
>
> - #### Added Color to Mask node.
>

> ### Update date: **2025.09.18**
>

> - #### Added Merge Identical Prompts node, which can merge identical prompts into one.
>
> - #### Added Append Prompt node: after detecting a keyword, can select Append / Replace Prompt / Full Replace with preset prompts.
>
> - #### Removed Text Block Loader node.
>
> - #### Comprehensively improved Tagged Image Select node: now can sort names descending or ascending, and added buttons to quickly jump to top or bottom. Merged Text Block Loader functionality into Tagged Image node.
>
> - #### Fixed Drawing node bugs.
>
> - #### Powerful LoRA Loader node supports searching LoRA names.
>
> - #### Improved Text Select V3 functionality.
>
> - #### Improved Visual Color Grading UX.
>
> - #### Improved Preset Resolution node functionality.
>

> ### Update date: **2025.09.13**
>

> - #### Added Int/String Convert node.
>
> - #### Added Transition Animation node, generating an animation from image A to image B.
>
> - #### Comprehensively improved Tagged Image Select node: can now randomly select images, and added a new "Medium Icons" mode to make differences easier to see. Can output folder path to the Load Image from Path node for parallel random selection. With "Remember opened location" enabled, outputs the path of the opened location; when off, outputs the path in the address bar.
>
> - #### Removed the UI of the Text Block Extractor node and reused the Tagged Image Select UI. Unlike Tagged Image Select, it doesn't show path indexes; instead it extracts text blocks directly into the node box, allowing prompt edits without changing the text blocks in the image.
>
> - #### Added Visual Color Grading node, supporting many parameters: "brightness, contrast, noise, vignette..." — not listing them all.
>
> - #### Other small optimizations not covered here.
>

> ### Update date: **2025.09.10**
>
> #### This update is pretty big.

> - #### Added Multi Text Input _ Five V2 node, for Text Image.
>
> - #### Changed dependency file paths for Merge, Crop, and Draw nodes to dynamic loading, so nodes no longer break when a filename ends with "main".
>
> - #### Added Cylindrical Projection node.
>
> - #### Added Preview Panorama node to VR-preview your images; can be used with a kontexet LoRA. Still testing; released early because someone just reported bugs in the previously released version and I didn't want to investigate carefully, so I released my currently working version directly.
>
> - #### Powerful LoRA Loader node's LoRA name list output type changed to string, which means it can be saved into text blocks! Save LoRAs and artist strings all in one image; when using it, just load one image, and this way your artist strings and LoRAs won't appear in the workflow—even if you send the original image, your art style won't leak! To support this feature, I also added a Text Classification node, so you can set a specific delimiter in the text block to separate LoRAs from prompts, then use the Text Split node to split them. Example workflow uploaded!
>
> - #### Major update to the Text Image node! It now supports image input; with an input, the node automatically composites the text image onto the input image, making it convenient to annotate images and create comparison images. Supports batch image loading! When loading multiple batches, it automatically sorts and computes font size and text-image resolution. To specify the sorting start number, step, prefix, and suffix, just use the syntax "#x:x#", where x is a number. For example, input "ZML_#0:0.5#W", then the first image's number is "ZML_0_W", the second "ZML_0.5_W"... and so on! To support this node, I also improved the Unify Resolution node; even more convenient together!
>

> ### Update date: **2025.09.06**

> - #### Improved Powerful LoRA Loader UI, making it more comfortable to use! Added multiple color themes!!
>
> - #### Improved all text nodes! They all support newlines! Also changed the default separator to ",\n\n" so prompt structure is clearer!
>
> - #### Text Select V3 added a preset text button, adding presets to the text box in one click!
> 
> - #### Added Load LoRA by Name (nunchaku) node. Yes, it supports nunchaku; pair the "Powerful LoRA Loader" with "Load LoRA by Name (nunchaku)" to use nunchaku more conveniently!
> 

> ### Update date: **2025.09.04**

> - #### Tagged Image Select node now remembers the last opened location, no more hunting through subfolders every time.
>
> - #### Removed the regular LoRA loader node.
>
> - #### Parse LoRA Metadata and Powerful LoRA's Civitai info fetch now save both MP4 and initial frame when encountering WAN LoRAs.
> 
> - #### Powerful LoRA Loader's batch add LoRA page supports MP4 playback!!
>
> - #### Some other small improvements, not detailed.
>

> ### Update date: **2025.09.03**

> - #### Fixed a small bug in Random Text Weight node.
>
> - #### Fixed Save Image node failing to preview images.
>
> - #### Mask Split node added a diagonal mask.
> 
> - #### Removed GIF File Path node; added Load Video from Path node, which also supports GIF.
>
> - #### Improved Text to Format node: besides NAI weight to SD, now supports clearing all weights in one click, whether NAI or SD weights. Appends a space after prompt commas, and removed help text (punctuation tagging means changing non-conforming commas, periods, and the "BREAK" syntax into SDXL-friendly syntax).
>
> - #### Added Restrict Image Aspect Ratio node, which can pad or crop an image to a specified ratio; afterwards use Restrict Solid Background node to remove the padding.
>
> - #### Improved Powerful LoRA Loader node, mainly the batch load LoRA UI.
>
>   * Besides square preview thumbnails, also supports vertical and horizontal.
>
>   * Can view and edit txt and log files (trigger words and descriptions) in real time, and delete a LoRA and related files in one click; deleted LoRAs are marked "Deleted" to prevent accidental loading.
>

> ### Update date: **2025.09.02**

> - #### Fixed Powerful LoRA node not working; the code was missing a punctuation mark.
>
> - #### Added Restrict Mask Shape node.
>
> - #### Fixed desktop pet failing to load properly.
>
> - #### Improved Tagged Prompts Loader.
>
> - #### Drawing node added several preset colors and improved UI and UX.
>
> - #### Improved Tagged Image Loader node.
>

> ### Update date: **2025.08.27**

> - #### Fixed the issue where Powerful LoRA Loader code caused abnormal button display on the ComfyUI settings page.
>
> - #### Fixed Auto Censor node failing to read YOLO models in some cases.
>
> - #### Added YOLO to Mask node.
>
> - #### Improved Preset Resolution and Preset Text nodes.
>
> - #### Added Mask Split node, which can split one mask into two or three; useful for conditional regions, such as YOLO automatically detecting and fixing faces.
>
> - #### Added Unify Image Resolution node.
>
> - #### Desktop pet added chat! Right-click to select chat mode, and enter your Google API key in settings to chat!
>  
>   * Also feeding! Open the shop, choose food, then feed the little sister! With subtitles and sound effects!
>  
>   * Added a countdown feature too, might be useful...
>  
>   * If you want to change desktop pet assets like sound effects and images, replace files with the same names in ComfyUI-ZML-Image\zml_w\web\images.
>  
>   * If you don't like this desktop pet, right-click to hide it or delete the file ComfyUI-ZML-Image\zml_w\web\js\zml_floating_ball.js.
>  

> ### Update date: **2025.08.27**

> - #### Improved Mask Split node.
>
> - #### Major update to the Drawing node: now supports drawing on input images, drawing mosaics, and drawing simple shapes, including "square, triangle, circle, heart, pentagon, arrow".
>
> - #### Added Image Deformation node, simulating Photoshop's Liquify and Distort, but currently doesn't support alpha channels; will fix when I have time.
>
> - #### The custom text input boxes of Text Select V3 and Powerful LoRA Loader are now read-only; click to open a popup for editing, no more writing in that cramped area.
>
> - #### Fixed Powerful LoRA Loader erroring when CLIP isn't connected; it is now truly optional.
>
> - #### Added a batch add LoRA popup page to Powerful LoRA Loader, with one-click fetching of LoRA info. Added CSS visual feedback to buttons so they don't look so plain.
>
> - #### Added Classify Images node, quickly classifying images into "no metadata, has metadata, has text block". Example workflow uploaded.
>
> - #### Added Load LoRA by Name node. Powerful LoRA node added a LoRA name list output socket, outputting loaded LoRA names and weights to "Load LoRA by Name", so changing one node's parameters affects multiple nodes. When chaining models and you don't want to manually add LoRAs in both LoRA nodes, connect "Load LoRA by Name" to sampler 2; then you only need to modify the Powerful LoRA Loader connected to sampler 1. Reference workflow uploaded.
>

> ### Update date: **2025.08.22**

> - #### Made all input sockets of the Powerful LoRA Loader optional.
>
> - ### Thoroughly fixed the UI display bugs in the Powerful LoRA Loader and Text Select V3!!
> 

> ### Update date: **2025.08.19**

> - #### Fixed some bugs in the Tagged Prompts node and improved some features.
>
> - ### Previously, the Text Image and Text Watermark nodes only showed transparency when the color code was left blank in fullscreen mode; now it works in all positions!
> 
> - #### Added a folder button to Powerful LoRA Loader; now you can put LoRAs in folders for easier categorization!! Create a folder, then drag LoRAs into it! To prevent accidental deletion, I restricted deletion to empty folders with no LoRAs! Folder style is customizable; I recommend setting the node to a color you like first, then using the eyedropper to color the folder.
>
> - #### The Powerful LoRA node has folders, so the Text Select V3 node must have one too!
>

> ### Update date: **2025.08.16**

> ### Super big update!!
> 
> - #### Text Line node can now randomize multiple lines at once.
>
> - #### Parse LoRA node also supports tree-style folders.
>
> - #### Added Text Select V3 node, which can add new text boxes in real time. Each text box has a corresponding boolean toggle and delete button, and can be named; names are not output—the node only merges and outputs the text content from enabled text boxes.
>
> - #### Added Powerful LoRA Loader node; yes, this node was inspired by RG.
>
>   * The node inherits the previous LoRA loader's **"tree folders, mouse-hover image previews, output preset txt prompts"**, and can add new LoRAs in real time like RG's Powerful LoRA Loader. It can also **set names and custom text** for LoRAs, stored in the workflow, independent of the LoRA and txt files!
>   * If you don't want to set names and custom text, you can shrink the size to minimum; the node supports resizing names and text boxes in real time! LoRAs have quick toggles, delete buttons, and drag handles; drag handles can be locked to prevent accidental touches—pretty awesome!!
>  
>   * Currently the **known issue** is that after refreshing the page the node shows its initial style, as if previously saved content is gone, but it's just a small display bug with no actual impact. Click "🔒" or something else to update the node and it returns to normal.
>

> ### Update date: **2025.08.14**

> #### Categorized the nodes and added an "Other" category.
> 
> - #### Added Rotate Image node.
>
> - #### Added Bridge Preview Image node.
>
> - #### Added foreground opacity adjustment to the Merge Images node.
>
> - #### Desktop pet now remembers its last position.
>
> - #### Added a text box to the Random Text Weight node.
>
> - #### Text Watermark and Text Image nodes added outline functionality. Previously a blank color code meant random color; now random color requires entering "ZML", and blank means transparent color. A transparent watermark doesn't obstruct viewing the original image and makes the watermark harder to remove.
>   

> ### Update date: **2025.08.11**

> - #### Updated the Drawing node.

> ### Update date: **2025.08.08**

> - #### Added Tagged Prompts Loader node, similar to the old weilin, with the UI rewritten in JS and features imitating the old weilin. Supports batch tag import, only txt files, in the format "Chinese,English", e.g. "一个女孩,1girl". Still a work in progress.

> ### Update date: **2025.08.07**

> - Added a floating ball!! It's interactive too~ Normal mode is a PNG image, GIF animation while running workflows; double-clicking the floating ball briefly changes the image and plays audio! Hovering over it gives a breathing effect!! Right-click the ball to disable double-click audio and hide the ball; settings have **"more detailed"** options! This is a purely for-fun feature; if you don't like it, turn it off in settings. To change images and GIF animation, replace files in the ComfyUI-ZML-Image\zml_w\web\images folder, but make sure filenames and formats are correct.
> 
> - Added a simple Save Image node with only three options: "Operation Mode, Save Path, Text Block Storage". Very tidy!
> 
> - Fixed some small bugs and made some small improvements.
> 

> Update date: 2025.08.06 Another super big update!!

> Added Tagged Image Loader node, UI borrowed from weilin; batch-load images and read text blocks by clicking buttons, hover over buttons to preview images!
> 
> Also added a single Text Block Loader node, more convenient than the Load Image node!!
> 
> Added an audio player node with several built-in audio clips: Ciallo～(∠・ω< )⌒☆
>  
> Removed the LoRA layer control node.
>
> Improved some nodes.

> Update date: 2025.08.03
> 
> It should now be installable via Manager; I've fixed the bug!
> 
> Added Double Float node.
> 
> Added Preset Resolution node, similar in function to Preset Text node.
> 
> Added Dual Int V3 (judgment node): preset three resolutions in the node, then evaluate the value input to the socket. If input width > height, output the first preset resolution; if width < height, output the third preset resolution; if width = height or the width-height difference doesn't exceed the threshold, output the second. I made this for WAN image-to-video. V2 could switch resolutions in one click but still required manual switching, and sometimes I forgot to adjust; V3 can automatically determine the video resolution, much more convenient.
> 
> To quickly prepare LoRA descriptions (log), trigger words (txt), and images, made a Parse LoRA Metadata node. Loading a LoRA automatically downloads the txt, log, and image folder needed by the LoRA loader, and places them in the `zml` subfolder of the LoRA loading directory—very convenient.
> 
> Visual Crop node now supports output at original resolution.
> 

> **Below is the earlier node introduction**
>

> 0. Compared with the official Save Image node, this adds a text block input: feed any text prompt into the node, and it writes the input text into the image metadata (not workflow info). The text block requires a specific method to extract. Supports custom image name prefixes and suffixes, image name counting, and naming based on current time. It can also scale images and remove image metadata (workflow info), keeping only text-block info to greatly reduce disk pressure.
> 
> 1. Compared with the official Load Image node, this node only loads a single-frame image; even if a GIF is loaded, it outputs only one image. Supports outputting images with alpha channels, can read the image's filename, and can read the text-block info saved in the image—yes, the text block saved by the save node.
> 
> 2. Load Image from Path supports reading images and corresponding text blocks from folders, with three modes: fixed index, sequential index, and random index (gacha to your heart's content!).
> 
> 3. Image/GIF to HTML File node: from the outside, you can't tell at all what is inside the file; you must download it and open it locally to display the image/GIF content. As for when this feature is mainly used... you know \_‘
> 
> 4. Converts NAI weight format to SD weight format; also helps filter unwanted tags, format punctuation, and delete arbitrary characters.
> 
> 5. Random Text Lines (also supports sequential and index loading) and Random Artists (customizable number of random artists and min/max artist weights), with a built-in txt file of 1000 artists; you can add your own.
>
> 6. There are multiple text input nodes and text select nodes. A text select node is for writing prompts into the node in advance, then choosing which one to enable—good for frequently used prompts (I usually put WAN's common prompts).
> 
> 7. Nodes that restrict resolution formats can format image-generation resolutions (the default generation resolution is "8"), and can also restrict WAN's resolution format and WAN's frame-count format; see for yourself how to use them.
> 
> 8. Use YOLO models for automatic censoring, or input your own mask for censoring.
> 
> 9. Add text watermarks to images; text automatically wraps at image edges, and fullscreen watermarks can also be generated, with built-in commercially usable fonts.
> 
> 10. Random integers or preset integers can be called by index, making random generation resolutions and quick resolution switching simple.
> 
> 11. Created three new nodes based on the LoRA node in ComfyUI-Custom-Scripts (LoRA Loader (pysss)). Original node GitHub link: https://github.com/pythongosssss/ComfyUI-Custom-Scripts
Thanks to the author for their work. Create a subfolder `zml` in the LoRA directory and put image, txt, and log files with the same names as the LoRA files in it, and the nodes can read the corresponding info. Hovering over a LoRA when selecting it previews the image, and LoRA files are categorized by folder. The folder structure should be: lora/zml. The lora folder holds LoRA files, e.g. 111.safetensors; the zml folder holds 111.png, 111.txt, 111.log. This really is a great idea; thanks again to the original author.
> 
> 12. Visual Crop Image node: connect a Load Image node to it, then click the "Crop Image" button to open the UI and manually adjust the crop area. Supports four crop methods: rectangle, circle, path selection, and brush (lasso) selection—no need to open Photoshop!
> 
> 13. Restrict Solid Background Size node automatically removes excess pixels in the background, currently supporting white, green, and transparent. The node crops away as much useless excess as possible to make image stitching convenient, and supports both rectangular and irregular background cutouts.
> 
> 14. Add Solid Background node can add a stroke around the outside of an image. If the image has an alpha channel, it can detect the subject's outline and stroke along it. Stroke colors support "white, black, green, transparent".
> 
> 15. Merge Images node combines 2–4 images in a Photoshop-like way. Although other nodes already provide this, I didn't find them easy to operate, so I made this one. Like the Crop Image node, click a button to open the UI and process images—no need to run the workflow beforehand. Just connect a Load Image node to this node, click the button, and edit. When done, your operations are saved inside the node; run the node directly to output the previously processed image. It can also be used for censoring images.
> 
> 16. Drawing node: just a brush to freely paint on the image.
> 
> 17. Image Pause node pauses for 15s, letting you choose which output pipe gets this image. Only three output sockets; unselected sockets output placeholder images instead of the input image. Can follow a sampler: save if satisfied, preview only if not. Normal Save Image nodes also save placeholder images even if they're only 1*1 pixel, but ZML_Save Image is specially optimized not to.

</details>

## ✨Image display updates for new nodes

<details>
<summary>Click to view images of updated nodes</summary>

> ### Update date: **2025.12.03**

> <img width="1611" height="754" alt="86637389058618596B347A3A32B22F4F" src="https://github.com/user-attachments/assets/9ae8bd04-4f8c-4527-9533-5e02acc9c0d9" />


> ### Update date: **2025.10.13**

> <img width="1393" height="595" alt="屏幕截图 2025-10-13 054901" src="https://github.com/user-attachments/assets/33b90b74-1bea-4701-9f0a-a3d3ed716a15" />
> <img width="1029" height="807" alt="屏幕截图 2025-10-13 054749" src="https://github.com/user-attachments/assets/3e3eaa22-6446-4a1e-8364-cbb6137c51be" />

> ### Update date: **2025.10.08**

> <img width="993" height="749" alt="D74C52B9786DDAEEBC107E59B95FD2BC" src="https://github.com/user-attachments/assets/b9966dbe-4f9e-4c11-b822-3464395620b2" />
> <img width="1679" height="760" alt="231A83BA9E7E49669AB4EE8CF2169744" src="https://github.com/user-attachments/assets/734f7e71-8207-45df-be0e-e73601e32174" />


> ### Update date: **2025.10.01**

> <img width="1430" height="802" alt="屏幕截图 2025-10-01 060838" src="https://github.com/user-attachments/assets/91e5d420-3cc7-4b2e-aac4-f4e3a31c4902" />
> <img width="1811" height="646" alt="屏幕截图 2025-10-01 055543" src="https://github.com/user-attachments/assets/36615d79-d0c3-484c-bfb7-13767552193e" />
> <img width="1417" height="886" alt="屏幕截图 2025-10-01 060430" src="https://github.com/user-attachments/assets/bffd73e3-7961-4378-bb4b-c13737ca33b7" />

> ### Update date: **2025.09.18**

> <img width="1416" height="735" alt="屏幕截图 2025-09-17 171252" src="https://github.com/user-attachments/assets/aa6bfc94-6970-41b4-a177-a2815f0d0eab" />
> <img width="1314" height="604" alt="屏幕截图 2025-09-17 171409" src="https://github.com/user-attachments/assets/e655ee31-e87d-4159-90b9-e61eb5df086a" />
> <img width="1850" height="922" alt="屏幕截图 2025-09-17 171441" src="https://github.com/user-attachments/assets/47520ee9-0fc6-4409-ba69-38f8271b562f" />
> <img width="1030" height="882" alt="屏幕截图 2025-09-17 171304" src="https://github.com/user-attachments/assets/508ee11d-6491-4f0e-9db0-653fd43b1c34" />
> <img width="567" height="623" alt="屏幕截图 2025-09-17 171416" src="https://github.com/user-attachments/assets/5ef10471-affc-4ec2-bf51-ee6ccc39357d" />

> ### Update date: **2025.09.13**

> <img width="868" height="875" alt="1" src="https://github.com/user-attachments/assets/31466b9e-e28b-42b4-87e1-2e3c53986620" />
> 
> <img width="1762" height="880" alt="2" src="https://github.com/user-attachments/assets/f03631ce-dddc-4aa9-b0ef-13a3b004a4e0" />
> 
> <img width="1373" height="526" alt="3" src="https://github.com/user-attachments/assets/e709c63b-a835-4805-b264-3a554e3c2bd4" />
>
> https://github.com/user-attachments/assets/ffd4a564-1659-4322-92ae-f47234c06702
> 

> ### Update date: **2025.09.06**

> <img width="1408" height="669" alt="屏幕截图 2025-09-09 013650" src="https://github.com/user-attachments/assets/4286f7b9-19fd-400e-8c98-16732a82815f" />
>
> ![5F46A8F3AA5F87588473C0F74707C213](https://github.com/user-attachments/assets/1452355a-ea95-4718-a835-bde0e791f379)
> 

> ### Update date: **2025.09.06**

><img width="1687" height="786" alt="4" src="https://github.com/user-attachments/assets/151b4379-c9ce-4339-b512-c8aaf313d6a0" />
>
> <img width="1154" height="839" alt="1" src="https://github.com/user-attachments/assets/b8229940-2363-4d93-8c21-9185bdb4efd1" />
> 
> <img width="1204" height="664" alt="2" src="https://github.com/user-attachments/assets/7561e40b-4461-4a44-a70b-0dfb27c6d290" />
> 
> <img width="986" height="830" alt="3" src="https://github.com/user-attachments/assets/3f5dc8a2-5183-4cee-96e7-8b39ce197b3e" />
>

> ### Update date: **2025.09.03**

> <img width="896" height="429" alt="1" src="https://github.com/user-attachments/assets/16d79123-9689-476d-a1cf-65431ba03dd0" />
> 
> <img width="909" height="778" alt="2" src="https://github.com/user-attachments/assets/eb20dc55-62e8-499b-bb8c-70f0158397c0" />
> 
> <img width="1103" height="759" alt="3" src="https://github.com/user-attachments/assets/3fdbb9d7-276a-468d-ab4b-b52b334346fd" />
> 

> ### Update date: **2025.09.02**

> <img width="1782" height="869" alt="2" src="https://github.com/user-attachments/assets/54bd9449-4034-4b1b-abdc-87dfefb1a3c4" />
> 
> <img width="1048" height="925" alt="4" src="https://github.com/user-attachments/assets/1607ebfc-0e33-4818-9845-9aa366a19ee1" />
> 
> <img width="1722" height="912" alt="3" src="https://github.com/user-attachments/assets/1ff2e9ce-0d44-473d-bf42-2c9b14366265" />
> 
> <img width="1356" height="865" alt="1" src="https://github.com/user-attachments/assets/e4b1370b-130a-419c-b0c4-d94ada5283df" />
>

> #### Early screenshots of the nodes (a small selection)

> <img width="1632" height="875" alt="1" src="https://github.com/user-attachments/assets/77ccda88-1851-4948-a45b-2f42b46d7f53" />
>
> <img width="1601" height="784" alt="2" src="https://github.com/user-attachments/assets/21f9d0aa-834e-48dd-9384-584e0a215284" />
>
> <img width="1210" height="913" alt="3" src="https://github.com/user-attachments/assets/3359a2fd-a55a-4068-aa25-0338298b7c0b" />
>
> <img width="1698" height="862" alt="4" src="https://github.com/user-attachments/assets/059746d8-31e0-4c97-a620-6e490a6a79b4" />
> 
> <img width="1607" height="755" alt="5" src="https://github.com/user-attachments/assets/8fe91394-8874-4eb4-85dc-d7f8ce6a86da" />
>
> <img width="1719" height="745" alt="6" src="https://github.com/user-attachments/assets/2eee7e21-52a0-4d6a-bd9f-8edd52e84eff" />
>
> <img width="1261" height="762" alt="7" src="https://github.com/user-attachments/assets/a1e67136-0ed7-4664-8f3a-3de69282f71b" />
>
> <img width="982" height="893" alt="8" src="https://github.com/user-attachments/assets/dd905d68-138d-4c30-a0e2-dbdb206c11e9" />
>
> <img width="1254" height="753" alt="9" src="https://github.com/user-attachments/assets/14e6f8df-8b36-4d06-a827-8bbdef1b0e8f" />
>
> <img width="1389" height="683" alt="10" src="https://github.com/user-attachments/assets/0757a6e3-d557-4284-ad56-dcc0e004b41c" />
>
> <img width="1294" height="816" alt="11" src="https://github.com/user-attachments/assets/de9b70a5-03b0-426a-90fc-bf1d8295abf2" />
>
> <img width="1131" height="712" alt="12" src="https://github.com/user-attachments/assets/c0d253aa-96c2-4a9e-b64f-682f3908fa2e" />
>
> <img width="1196" height="639" alt="13" src="https://github.com/user-attachments/assets/c1793444-d44f-47cd-89a4-67c408cde01e" />
>
> <img width="911" height="894" alt="14" src="https://github.com/user-attachments/assets/4f666b73-f968-4182-a327-e29187ddf202" />
>
> <img width="1290" height="760" alt="15" src="https://github.com/user-attachments/assets/5a520228-fe42-49c9-a43d-e545474254f4" />

</details>

### ✨Companion script repository:

`This is where I put some small tools—some help with using nodes, others are extracted node features.`

`The scripts all run standalone, not inside ComfyUI.`

- **https://github.com/zml-w/ZML-Image-Script/tree/main**

## ✨QQ group: ~~[1093764831](https://qm.qq.com/q/exEUdvzrgW)~~ (currently no group)

- **The original purpose of ZML-Image nodes is to make it easy to save image prompts—the keyword "text block" that often appears in the nodes.**

- **I've shared some images with text blocks, small tools, and workflows (all node-related) in the group chat; you're also welcome to share your own saved image text blocks.**

## ✨Some nodes and features borrow from others; thanks to them 💕

### Borrowed code:

- **LoRA loader node: https://github.com/pythongosssss/ComfyUI-Custom-Scripts**

- **Sampler nodes:**

   * Borrowed the seed method and preview implementation from the [Efficiency Sampler](https://github.com/jags111/efficiency-nodes-comfyui).
  
   * Borrowed the GPU noise method from [SMZ](https://github.com/shiimizu/ComfyUI_smZNodes).
  
   * Borrowed the dynamic video preview method from the [Video nodes](https://github.com/Kosinkadink/ComfyUI-VideoHelperSuite).

### Inspiration borrowed from:

- **Desktop pet: https://github.com/11dogzi/Comfyui-ergouzi-kaiguan**

- **Tagged prompts: https://github.com/weilin9999/WeiLin-ComfyUI-prompt-all-in-one**

- **Bridge Preview Image: https://github.com/ltdrdata/ComfyUI-Impact-Pack**

- **Powerful LoRA Loader: https://github.com/rgthree/rgthree-comfy**

- **Switch Anything: https://github.com/yolain/ComfyUI-Easy-Use**

### Filter Prompts V2 uses a word list hand-curated by [Miaokao](https://civitai.com/user/MIAOKA)
  
### Advanced image processing nodes use some third-party libraries:

- **cropper.min.js**
  
- **fabric.min.js**
  
- **pixi.min.js**
  
- **three.min.js**

## Issues and ideas are welcome; I'll implement as many as time and ability allow

<sub>I feel this node pack is getting a bit bloated; later I may try refactoring it or creating new node groups.</sub>

### 🤗Thanks to the following contributors!

[![Contributors](https://contrib.rocks/image?repo=zml-w/ComfyUI-ZML-Image)](https://github.com/zml-w/ComfyUI-ZML-Image/graphs/contributors)

---

`Little sister is so cute, here's one`

<img width="1024" height="540" alt="妹相随_6" src="https://github.com/user-attachments/assets/bc18deae-6c3c-4e70-a642-1b4210accdc3" />

