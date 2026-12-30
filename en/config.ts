import { defineAdditionalConfig } from 'vitepress'
 import { prefixLang } from '../helper/lang'

const sidebar = [
    {
        text: 'AI Infinite Canvases',
        link: '/infinite-canvas.md',
        items: [
            { text: 'AI Infinite Canvas', link: '/infinite-canvas.md#ai-infinite-canvas' },
            { text: 'AI Design Workspace', link: '/infinite-canvas.md#ai-design-workspace' },
            { text: 'Image Generation Workflow', link: '/infinite-canvas.md#image-generation-workflow' },
            { text: 'Image Revision Tree', link: '/infinite-canvas.md#image-revision-tree' },
            { text: 'AI Inpainting Editor', link: '/infinite-canvas.md#ai-inpainting-editor' },
            { text: 'AI Asset Board', link: '/infinite-canvas.md#ai-asset-board' },
            { text: 'Canvas Agent', link: '/infinite-canvas.md#canvas-agent' },
            { text: 'Collaborative Whiteboard', link: '/infinite-canvas.md#collaborative-whiteboard' },
            { text: 'AI Video Canvas', link: '/infinite-canvas.md#ai-video-canvas' },
            { text: 'Multimodal Research Board', link: '/infinite-canvas.md#multimodal-research-board' },
            { text: 'AI UI Canvas', link: '/infinite-canvas.md#ai-ui-canvas' },
            { text: 'AI Moodboard', link: '/infinite-canvas.md#ai-moodboard' },
        ],
    },
    {
        text: 'Industrial Visualization',
        link: '/industrial.md',
        items: [
            { text: 'Web SCADA Designer', link: '/industrial.md#web-scada-designer' },
            { text: 'SCADA Symbol Library', link: '/industrial.md#scada-symbol-library' },
            { text: 'Process Flow Diagram', link: '/industrial.md#process-flow-diagram' },
            { text: 'Factory Dashboard', link: '/industrial.md#factory-dashboard' },
            { text: 'AGV Fleet Map', link: '/industrial.md#agv-fleet-map' },
            { text: 'Electrical Single-Line Diagram', link: '/industrial.md#electrical-single-line-diagram' },
            { text: 'Building Automation Map', link: '/industrial.md#building-automation-map' },
            { text: 'PV Plant Monitor', link: '/industrial.md#pv-plant-monitor' },
            { text: 'Water Network Map', link: '/industrial.md#water-network-map' },
            { text: 'Wastewater Dashboard', link: '/industrial.md#wastewater-dashboard' },
            { text: 'Battery Storage Monitor', link: '/industrial.md#battery-storage-monitor' },
            { text: 'Data Center Rack Map', link: '/industrial.md#data-center-rack-map' },
            { text: '2D Production Twin', link: '/industrial.md#_2d-production-twin' },
            { text: 'Wind Farm Viewer', link: '/industrial.md#wind-farm-viewer' },
            { text: 'HVAC Schematic', link: '/industrial.md#hvac-schematic' },
        ],
    },
    {
        text: 'AI Design and Layout',
        link: '/design.md',
        items: [
            { text: 'AI Poster Generator', link: '/design.md#ai-poster-generator' },
            { text: 'Online Design Editor', link: '/design.md#online-design-editor' },
            { text: 'AI Slide Editor', link: '/design.md#ai-slide-editor' },
            { text: 'Product Image Generator', link: '/design.md#product-image-generator' },
            { text: 'Vector Editor', link: '/design.md#vector-editor' },
            { text: 'AI Product Studio', link: '/design.md#ai-product-studio' },
            { text: 'Responsive Poster Builder', link: '/design.md#responsive-poster-builder' },
            { text: 'Mini Program Poster Editor', link: '/design.md#mini-program-poster-editor' },
            { text: 'AI Infographic Builder', link: '/design.md#ai-infographic-builder' },
            { text: 'Logo Maker', link: '/design.md#logo-maker' },
            { text: 'AI Comic Editor', link: '/design.md#ai-comic-editor' },
            { text: 'Certificate Designer', link: '/design.md#certificate-designer' },
        ],
    },
    {
        text: 'AI Animation and Video',
        link: '/animation.md',
        items: [
            { text: 'AI Animation Studio', link: '/animation.md#ai-animation-studio' },
            { text: 'AI Storyboard Studio', link: '/animation.md#ai-storyboard-studio' },
            { text: 'Web Animation Timeline', link: '/animation.md#web-animation-timeline' },
            { text: '2D Camera Editor', link: '/animation.md#_2d-camera-editor' },
            { text: 'Kinetic Caption Editor', link: '/animation.md#kinetic-caption-editor' },
            { text: 'Sprite Animator', link: '/animation.md#sprite-animator' },
            { text: 'Video Rough Cut Editor', link: '/animation.md#video-rough-cut-editor' },
            { text: 'Interactive Ad Builder', link: '/animation.md#interactive-ad-builder' },
            { text: 'Talking Avatar Editor', link: '/animation.md#talking-avatar-editor' },
        ],
    },
    {
        text: 'Workflows and Knowledge Graphs',
        link: '/workflows.md',
        items: [
            { text: 'AI Agent Builder', link: '/workflows.md#ai-agent-builder' },
            { text: 'AI Flowchart Builder', link: '/workflows.md#ai-flowchart-builder' },
            { text: 'AI Mind Map', link: '/workflows.md#ai-mind-map' },
            { text: 'Knowledge Graph Explorer', link: '/workflows.md#knowledge-graph-explorer' },
            { text: 'ER Diagram Editor', link: '/workflows.md#er-diagram-editor' },
            { text: 'Multi-Agent Dashboard', link: '/workflows.md#multi-agent-dashboard' },
            { text: 'RAG Inspector', link: '/workflows.md#rag-inspector' },
            { text: 'Approval Workflow Builder', link: '/workflows.md#approval-workflow-builder' },
            { text: 'Architecture Diagram Tool', link: '/workflows.md#architecture-diagram-tool' },
            { text: 'Data Lineage Viewer', link: '/workflows.md#data-lineage-viewer' },
        ],
    },
    {
        text: 'Business Collaboration and Data Visualization',
        link: '/business.md',
        items: [
            { text: 'Low-Code Dashboard Builder', link: '/business.md#low-code-dashboard-builder' },
            { text: 'Network Topology Monitor', link: '/business.md#network-topology-monitor' },
            { text: 'Project Gantt Chart', link: '/business.md#project-gantt-chart' },
            { text: 'Org Chart Editor', link: '/business.md#org-chart-editor' },
            { text: 'Team Kanban Board', link: '/business.md#team-kanban-board' },
            { text: 'Visual Form Builder', link: '/business.md#visual-form-builder' },
            { text: 'Data Story Builder', link: '/business.md#data-story-builder' },
            { text: 'Meeting Whiteboard', link: '/business.md#meeting-whiteboard' },
        ],
    },
    {
        text: 'Space Planning and Transportation',
        link: '/spatial.md',
        items: [
            { text: 'Floor Plan Editor', link: '/spatial.md#floor-plan-editor' },
            { text: 'Seat Map Builder', link: '/spatial.md#seat-map-builder' },
            { text: 'Exhibition Floor Map', link: '/spatial.md#exhibition-floor-map' },
            { text: 'Warehouse Slot Map', link: '/spatial.md#warehouse-slot-map' },
            { text: 'Delivery Map', link: '/spatial.md#delivery-map' },
            { text: 'Parking Lot Plan', link: '/spatial.md#parking-lot-plan' },
            { text: 'Transit Diagram', link: '/spatial.md#transit-diagram' },
        ],
    },
    {
        text: 'Product Customization and Printing',
        link: '/printing.md',
        items: [
            { text: 'T-Shirt Designer', link: '/printing.md#t-shirt-designer' },
            { text: 'Phone Case Designer', link: '/printing.md#phone-case-designer' },
            { text: 'Label Designer', link: '/printing.md#label-designer' },
            { text: 'Packaging Net Editor', link: '/printing.md#packaging-net-editor' },
            { text: 'Photo Book Builder', link: '/printing.md#photo-book-builder' },
            { text: 'Business Card Editor', link: '/printing.md#business-card-editor' },
            { text: 'Calendar Designer', link: '/printing.md#calendar-designer' },
        ],
    },
    {
        text: 'Data Annotation and Engineering Review',
        link: '/annotation.md',
        items: [
            { text: 'Object Detection Annotator', link: '/annotation.md#object-detection-annotator' },
            { text: 'Segmentation Editor', link: '/annotation.md#segmentation-editor' },
            { text: 'Video Tracking Annotator', link: '/annotation.md#video-tracking-annotator' },
            { text: 'OCR Review Tool', link: '/annotation.md#ocr-review-tool' },
            { text: 'Engineering Drawing Viewer', link: '/annotation.md#engineering-drawing-viewer' },
            { text: 'PCB Layout Viewer', link: '/annotation.md#pcb-layout-viewer' },
        ],
    },
    {
        text: 'Education and Scientific Illustration',
        link: '/education.md',
        items: [
            { text: 'Teaching Whiteboard', link: '/education.md#teaching-whiteboard' },
            { text: 'Interactive Geometry Board', link: '/education.md#interactive-geometry-board' },
            { text: 'Physics Lab Visualizer', link: '/education.md#physics-lab-visualizer' },
            { text: 'Interactive Storybook', link: '/education.md#interactive-storybook' },
            { text: 'Visual Quiz Builder', link: '/education.md#visual-quiz-builder' },
            { text: 'Scientific Figure Editor', link: '/education.md#scientific-figure-editor' },
        ],
    },
    {
        text: 'Games and Interactive Storytelling',
        link: '/games.md',
        items: [
            { text: '2D Level Editor', link: '/games.md#_2d-level-editor' },
            { text: 'Jigsaw Puzzle', link: '/games.md#jigsaw-puzzle' },
            { text: 'Tower Defense Map', link: '/games.md#tower-defense-map' },
            { text: 'Branching Story Editor', link: '/games.md#branching-story-editor' },
        ],
    },
    {
        text: 'Personal Creative Tools',
        link: '/creative.md',
        items: [
            { text: 'Fuse Bead Designer', link: '/creative.md#fuse-bead-designer' },
            { text: 'Bead Bracelet Designer', link: '/creative.md#bead-bracelet-designer' },
            { text: 'Travel Journal Map', link: '/creative.md#travel-journal-map' },
            { text: 'Digital Planner', link: '/creative.md#digital-planner' },
        ],
    },
]

prefixLang(sidebar as any, 'en')


export default defineAdditionalConfig({
    description: "LeaferJS Use Cases",
    lang: 'en-US',

    themeConfig: {
        nav:[],
        sidebar: {
            '/en/': sidebar ,
        },

        outlineTitle: 'On this page',

        lastUpdatedText: 'Last updated',

        docFooter: {
            prev: 'Previous',
            next: 'Next'
        },

        editLink: {
            pattern: 'https://github.com/leaferjs/leafer-use-cases/edit/main/:path',
            text: 'Edit this page on GitHub'
        },
    }
})