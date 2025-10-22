// Data from the provided JSON
const data = {
  "actors": [
    {
      "id": "tni-polri",
      "name": "TNI/Polri",
      "size": "large",
      "cluster": "state",
      "description": "Indonesian Military and Police forces responsible for maintaining order and security",
      "issues": ["Security", "State legitimacy", "Institutional survival"],
      "x": 400,
      "y": 200
    },
    {
      "id": "central-govt",
      "name": "Pemerintah Pusat",
      "size": "large", 
      "cluster": "state",
      "description": "Central government including presidents, ministers, and Jakarta-based officials",
      "issues": ["National unity", "Political stability", "International image"],
      "x": 300,
      "y": 150
    },
    {
      "id": "laskar-jihad",
      "name": "Laskar Jihad",
      "size": "large",
      "cluster": "militia",
      "description": "Java-based Salafi militant group that deployed to Maluku",
      "issues": ["Defense of Muslims", "Jihad ideology", "Religious supremacy"],
      "x": 600,
      "y": 300
    },
    {
      "id": "local-christians",
      "name": "Komunitas Kristen Lokal",
      "size": "large",
      "cluster": "local",
      "description": "Native Ambonese Christian communities",
      "issues": ["Religious freedom", "Safety", "Cultural preservation"],
      "x": 150,
      "y": 300
    },
    {
      "id": "local-muslims", 
      "name": "Komunitas Muslim Lokal",
      "size": "large",
      "cluster": "local", 
      "description": "Native Ambonese Muslim communities",
      "issues": ["Religious freedom", "Safety", "Political representation"],
      "x": 550,
      "y": 400
    },
    {
      "id": "local-govt",
      "name": "Pemerintah Daerah",
      "size": "medium",
      "cluster": "state",
      "description": "Local government officials including mayors and governors",
      "issues": ["Political survival", "Patronage networks", "Regional autonomy"],
      "x": 350,
      "y": 100
    },
    {
      "id": "brigade-manguni",
      "name": "Brigade Manguni", 
      "size": "medium",
      "cluster": "militia",
      "description": "Manado-based Christian militia group",
      "issues": ["Defense of Christians", "Retaliation", "Regional solidarity"],
      "x": 100,
      "y": 200
    },
    {
      "id": "fkm",
      "name": "Front Kedaulatan Maluku (FKM)",
      "size": "medium",
      "cluster": "militia", 
      "description": "Pro-independence separatist organization",
      "issues": ["Independence", "Anti-Indonesian sentiment", "RMS revival"],
      "x": 200,
      "y": 400
    },
    {
      "id": "bbm-communities",
      "name": "BBM Communities",
      "size": "medium",
      "cluster": "local",
      "description": "Buton-Bugis-Makassar migrant communities from Sulawesi",
      "issues": ["Economic integration", "Social acceptance", "Political access"],
      "x": 650,
      "y": 200
    },
    {
      "id": "pela-gandong",
      "name": "Pela/Gandong Networks",
      "size": "medium",
      "cluster": "civil-society",
      "description": "Traditional cross-religious kinship and alliance networks",
      "issues": ["Cultural preservation", "Reconciliation", "Traditional values"],
      "x": 300,
      "y": 350
    },
    {
      "id": "gpp",
      "name": "Gerakan Perempuan Peduli (GPP)",
      "size": "small",
      "cluster": "civil-society", 
      "description": "Women's interfaith peace movement",
      "issues": ["Reconciliation", "Women's rights", "Interfaith dialogue"],
      "x": 250,
      "y": 450
    },
    {
      "id": "baku-bae",
      "name": "Gerakan Damai Baku Bae",
      "size": "small",
      "cluster": "civil-society",
      "description": "Youth-led peace movement", 
      "issues": ["Peace building", "Youth empowerment", "Interfaith dialogue"],
      "x": 350,
      "y": 500
    },
    {
      "id": "media",
      "name": "Media Lokal/Nasional",
      "size": "small",
      "cluster": "other",
      "description": "Local and national media outlets",
      "issues": ["Information control", "Public opinion", "Sensationalism vs peace journalism"],
      "x": 500,
      "y": 100
    },
    {
      "id": "youth-gangs",
      "name": "Youth Gangs/Preman",
      "size": "small", 
      "cluster": "local",
      "description": "Local youth gangs and street-level enforcers",
      "issues": ["Territory control", "Economic opportunity", "Social status"],
      "x": 450,
      "y": 450
    },
    {
      "id": "ji",
      "name": "Jamaah Islamiyah (JI)",
      "size": "small",
      "cluster": "militia",
      "description": "Transnational jihadist network",
      "issues": ["Global jihad", "Training", "Network infiltration"],
      "x": 700,
      "y": 350
    }
  ],
  "external_actors": [
    {
      "id": "intl-ngos",
      "name": "International NGOs",
      "description": "Foreign humanitarian and advocacy organizations",
      "issues": ["Human rights", "Aid delivery", "Conflict monitoring"],
      "x": 100,
      "y": 500
    },
    {
      "id": "diaspora", 
      "name": "Diaspora Networks",
      "description": "Maluku communities abroad, especially RMS supporters",
      "issues": ["Separatism", "International advocacy", "Funding"],
      "x": 50,
      "y": 400
    }
  ],
  "issues": [
    {
      "id": "religious-identity",
      "name": "Religious Identity",
      "x": 400,
      "y": 300
    },
    {
      "id": "political-control", 
      "name": "Political Control",
      "x": 300,
      "y": 250
    },
    {
      "id": "economic-resources",
      "name": "Economic Resources", 
      "x": 500,
      "y": 350
    },
    {
      "id": "territorial-claims",
      "name": "Territorial Claims",
      "x": 200,
      "y": 350
    }
  ],
  "relationships": [
    {
      "from": "central-govt",
      "to": "tni-polri", 
      "type": "formal-alliance",
      "description": "Formal command structure and institutional hierarchy"
    },
    {
      "from": "central-govt",
      "to": "local-govt",
      "type": "formal-alliance", 
      "description": "Administrative hierarchy and policy implementation"
    },
    {
      "from": "laskar-jihad",
      "to": "local-muslims",
      "type": "informal-alliance",
      "description": "Religious solidarity and mutual support during conflict"
    },
    {
      "from": "brigade-manguni", 
      "to": "local-christians",
      "type": "informal-alliance",
      "description": "Religious solidarity and defense cooperation"
    },
    {
      "from": "laskar-jihad",
      "to": "brigade-manguni",
      "type": "conflict",
      "description": "Direct armed confrontation and ideological opposition"
    },
    {
      "from": "local-christians",
      "to": "local-muslims", 
      "type": "broken-connection",
      "description": "Traditional pela/gandong bonds severed during conflict"
    },
    {
      "from": "pela-gandong",
      "to": "local-christians",
      "type": "informal-connection",
      "description": "Traditional kinship and alliance networks"
    },
    {
      "from": "pela-gandong",
      "to": "local-muslims",
      "type": "informal-connection", 
      "description": "Traditional kinship and alliance networks"
    },
    {
      "from": "fkm",
      "to": "central-govt",
      "type": "conflict",
      "description": "Separatist opposition to Indonesian state"
    },
    {
      "from": "fkm",
      "to": "local-christians",
      "type": "informal-alliance",
      "description": "Opportunistic alignment against Indonesian state"
    },
    {
      "from": "bbm-communities",
      "to": "local-muslims", 
      "type": "close-relationship",
      "description": "Religious affinity and mutual economic interests"
    },
    {
      "from": "gpp",
      "to": "baku-bae",
      "type": "formal-alliance",
      "description": "Coordination in peace-building activities"
    },
    {
      "from": "gpp",
      "to": "pela-gandong",
      "type": "informal-alliance",
      "description": "Shared commitment to reconciliation"
    },
    {
      "from": "ji",
      "to": "laskar-jihad",
      "type": "informal-connection",
      "description": "Overlapping networks and shared jihadist ideology"
    },
    {
      "from": "youth-gangs",
      "to": "local-christians",
      "type": "informal-connection",
      "description": "Opportunistic alliances and provocation"
    },
    {
      "from": "youth-gangs", 
      "to": "local-muslims",
      "type": "informal-connection",
      "description": "Opportunistic alliances and provocation"
    },
    {
      "from": "diaspora",
      "to": "fkm",
      "type": "influence",
      "description": "Financial and ideological support for separatism"
    },
    {
      "from": "intl-ngos",
      "to": "gpp",
      "type": "influence",
      "description": "Funding and technical support for peace initiatives"
    }
  ]
};

// Global variables
let currentFilter = 'all';
let svg, actorsGroup, relationshipsGroup, issuesGroup, externalActorsGroup;

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    console.log('Initializing application...');
    initializeSVG();
    drawDiagram();
    setupEventListeners();
});

function initializeSVG() {
    svg = document.getElementById('network-diagram');
    actorsGroup = document.getElementById('actors');
    relationshipsGroup = document.getElementById('relationships');
    issuesGroup = document.getElementById('issues');
    externalActorsGroup = document.getElementById('external-actors');
    
    console.log('SVG elements initialized:', {
        svg: !!svg,
        actorsGroup: !!actorsGroup,
        relationshipsGroup: !!relationshipsGroup,
        issuesGroup: !!issuesGroup,
        externalActorsGroup: !!externalActorsGroup
    });
}

function drawDiagram() {
    console.log('Drawing diagram...');
    drawRelationships();
    drawIssues();
    drawActors();
    drawExternalActors();
    console.log('Diagram drawing complete');
}

function createActorShape(actor, radius) {
    const shape = actor.cluster;
    let element;

    switch (shape) {
        case 'state':
            element = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
            element.setAttribute('x', actor.x - radius);
            element.setAttribute('y', actor.y - radius);
            element.setAttribute('width', radius * 2);
            element.setAttribute('height', radius * 2);
            break;
        case 'militia':
            element = document.createElementNS('http://www.w3.org/2000/svg', 'polygon');
            const points = `${actor.x},${actor.y - radius} ${actor.x - radius},${actor.y + radius} ${actor.x + radius},${actor.y + radius}`;
            element.setAttribute('points', points);
            break;
        case 'civil-society':
            element = document.createElementNS('http://www.w3.org/2000/svg', 'polygon');
            let starPoints = '';
            const outerRadius = radius;
            const innerRadius = radius / 2;
            for (let i = 0; i < 10; i++) {
                const r = (i % 2 === 0) ? outerRadius : innerRadius;
                const angle = (i * 36) * (Math.PI / 180);
                const x = actor.x + r * Math.sin(angle);
                const y = actor.y - r * Math.cos(angle);
                starPoints += `${x},${y} `;
            }
            element.setAttribute('points', starPoints.trim());
            break;
        default:
            element = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
            element.setAttribute('cx', actor.x);
            element.setAttribute('cy', actor.y);
            element.setAttribute('r', radius);
            break;
    }

    element.classList.add('actor-shape');
    element.classList.add(actor.cluster);
    element.setAttribute('data-actor-id', actor.id);
    element.setAttribute('data-cluster', actor.cluster);

    return element;
}

function drawActors() {
    console.log('Drawing actors:', data.actors.length);
    
    data.actors.forEach((actor, index) => {
        const radius = getActorRadius(actor.size);
        
        // Create actor shape
        const shape = createActorShape(actor, radius);
        
        // Add click event for modal
        shape.addEventListener('click', (e) => {
            e.stopPropagation();
            console.log('Actor clicked:', actor.name);
            showActorModal(actor);
        });
        
        actorsGroup.appendChild(shape);
        
        // Add text label with better positioning
        const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        text.setAttribute('x', actor.x);
        text.setAttribute('y', actor.y + radius + 12);
        text.classList.add('actor-text');
        text.setAttribute('data-cluster', actor.cluster);
        
        // Split long text into multiple lines
        const words = actor.name.split(' ');
        if (words.length > 2) {
            const tspan1 = document.createElementNS('http://www.w3.org/2000/svg', 'tspan');
            tspan1.setAttribute('x', actor.x);
            tspan1.setAttribute('dy', 0);
            tspan1.textContent = words.slice(0, 2).join(' ');
            text.appendChild(tspan1);
            
            if (words.length > 2) {
                const tspan2 = document.createElementNS('http://www.w3.org/2000/svg', 'tspan');
                tspan2.setAttribute('x', actor.x);
                tspan2.setAttribute('dy', 12);
                tspan2.textContent = words.slice(2).join(' ');
                text.appendChild(tspan2);
            }
        } else {
            text.textContent = actor.name;
        }
        
        actorsGroup.appendChild(text);
        
        console.log(`Drew actor ${index + 1}: ${actor.name} at (${actor.x}, ${actor.y})`);
    });
}

function drawExternalActors() {
    console.log('Drawing external actors:', data.external_actors.length);
    
    data.external_actors.forEach((actor, index) => {
        const radius = 20;
        
        // Create partial circle (arc) for external actors
        const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        circle.setAttribute('cx', actor.x);
        circle.setAttribute('cy', actor.y);
        circle.setAttribute('r', radius);
        circle.classList.add('external-actor');
        circle.setAttribute('data-actor-id', actor.id);
        circle.setAttribute('data-cluster', 'external');
        
        // Add click event for modal
        circle.addEventListener('click', (e) => {
            e.stopPropagation();
            console.log('External actor clicked:', actor.name);
            showActorModal(actor);
        });
        
        externalActorsGroup.appendChild(circle);
        
        // Add text label
        const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        text.setAttribute('x', actor.x);
        text.setAttribute('y', actor.y + radius + 12);
        text.classList.add('external-text');
        text.setAttribute('data-cluster', 'external');
        text.textContent = actor.name;
        
        externalActorsGroup.appendChild(text);
        
        console.log(`Drew external actor ${index + 1}: ${actor.name} at (${actor.x}, ${actor.y})`);
    });
}

function drawIssues() {
    console.log('Drawing issues:', data.issues.length);
    
    data.issues.forEach((issue, index) => {
        const width = 100;
        const height = 40;
        
        // Create issue rectangle
        const rect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
        rect.setAttribute('x', issue.x - width/2);
        rect.setAttribute('y', issue.y - height/2);
        rect.setAttribute('width', width);
        rect.setAttribute('height', height);
        rect.classList.add('issue-rect');
        rect.setAttribute('rx', 4);
        
        issuesGroup.appendChild(rect);
        
        // Add text label with word wrapping
        const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        text.setAttribute('x', issue.x);
        text.setAttribute('y', issue.y);
        text.classList.add('issue-text');
        
        const words = issue.name.split(' ');
        if (words.length > 1) {
            const tspan1 = document.createElementNS('http://www.w3.org/2000/svg', 'tspan');
            tspan1.setAttribute('x', issue.x);
            tspan1.setAttribute('dy', -6);
            tspan1.textContent = words[0];
            text.appendChild(tspan1);
            
            const tspan2 = document.createElementNS('http://www.w3.org/2000/svg', 'tspan');
            tspan2.setAttribute('x', issue.x);
            tspan2.setAttribute('dy', 12);
            tspan2.textContent = words.slice(1).join(' ');
            text.appendChild(tspan2);
        } else {
            text.textContent = issue.name;
        }
        
        issuesGroup.appendChild(text);
        
        console.log(`Drew issue ${index + 1}: ${issue.name} at (${issue.x}, ${issue.y})`);
    });
}

function drawRelationships() {
    console.log('Drawing relationships:', data.relationships.length);
    
    data.relationships.forEach((rel, index) => {
        const fromActor = findActor(rel.from);
        const toActor = findActor(rel.to);
        
        if (!fromActor || !toActor) {
            console.warn(`Could not find actors for relationship:`, rel);
            return;
        }
        
        const line = createRelationshipLine(fromActor, toActor, rel.type, rel.description, rel.from, rel.to);
        relationshipsGroup.appendChild(line);
        
        console.log(`Drew relationship ${index + 1}: ${fromActor.name} -> ${toActor.name} (${rel.type})`);
    });
}

function createRelationshipLine(fromActor, toActor, type, description, fromId, toId) {
    let element;
    
    if (type === 'conflict') {
        // Create zigzag path for conflict
        element = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        const pathData = createZigzagPath(fromActor.x, fromActor.y, toActor.x, toActor.y);
        element.setAttribute('d', pathData);
    } else {
        // Create regular line
        element = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        element.setAttribute('x1', fromActor.x);
        element.setAttribute('y1', fromActor.y);
        element.setAttribute('x2', toActor.x);
        element.setAttribute('y2', toActor.y);
    }
    
    element.classList.add('relationship-line');
    element.classList.add(type);
    element.setAttribute('data-from', fromId);
    element.setAttribute('data-to', toId);
    
    // Add click event for relationship modal
    element.addEventListener('click', (e) => {
        e.stopPropagation();
        console.log('Relationship clicked:', fromActor.name, '->', toActor.name);
        showRelationshipModal(fromActor, toActor, type, description);
    });
    
    return element;
}

function createZigzagPath(x1, y1, x2, y2) {
    const segments = 4;
    const amplitude = 8;
    const dx = (x2 - x1) / segments;
    const dy = (y2 - y1) / segments;
    
    let path = `M ${x1} ${y1}`;
    
    for (let i = 1; i <= segments; i++) {
        const x = x1 + dx * i;
        const y = y1 + dy * i;
        const offset = (i % 2 === 0) ? amplitude : -amplitude;
        
        // Calculate perpendicular offset
        const length = Math.sqrt(dx * dx + dy * dy);
        if (length > 0) {
            const perpX = -dy / length * offset;
            const perpY = dx / length * offset;
            path += ` L ${x + perpX} ${y + perpY}`;
        } else {
            path += ` L ${x} ${y}`;
        }
    }
    
    return path;
}

function findActor(id) {
    return data.actors.find(actor => actor.id === id) || 
           data.external_actors.find(actor => actor.id === id);
}

function getActorRadius(size) {
    switch(size) {
        case 'large': return 25;
        case 'medium': return 20;
        case 'small': return 15;
        default: return 20;
    }
}

function setupEventListeners() {
    console.log('Setting up event listeners...');
    
    // Filter buttons
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            const filter = e.target.getAttribute('data-filter');
            setFilter(filter);
            
            // Update active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            e.target.classList.add('active');
        });
    });
    
    // Modal close buttons
    const closeButtons = document.querySelectorAll('.modal-close');
    closeButtons.forEach(button => {
        button.addEventListener('click', closeModals);
    });
    
    // Close modal when clicking outside
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal')) {
            closeModals();
        }
    });
    
    // Escape key to close modals
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeModals();
        }
    });
    
    console.log('Event listeners setup complete');
}

function setFilter(filter) {
    console.log('Setting filter:', filter);
    currentFilter = filter;
    
    // Show/hide actors based on filter
    const actors = document.querySelectorAll('.actor-shape, .external-actor');
    const texts = document.querySelectorAll('.actor-text, .external-text');
    const relationships = document.querySelectorAll('.relationship-line');
    
    actors.forEach((actor) => {
        const cluster = actor.getAttribute('data-cluster');
        const shouldShow = filter === 'all' || cluster === filter;
        
        if (shouldShow) {
            actor.classList.remove('filtered-out');
        } else {
            actor.classList.add('filtered-out');
        }
    });
    
    texts.forEach((text) => {
        const cluster = text.getAttribute('data-cluster');
        const shouldShow = filter === 'all' || cluster === filter;
        
        if (shouldShow) {
            text.classList.remove('filtered-out');
        } else {
            text.classList.add('filtered-out');
        }
    });
    
    // Filter relationships based on visible actors
    relationships.forEach(rel => {
        const fromId = rel.getAttribute('data-from');
        const toId = rel.getAttribute('data-to');
        const fromActor = findActor(fromId);
        const toActor = findActor(toId);
        
        const fromCluster = fromActor ? fromActor.cluster || 'external' : 'unknown';
        const toCluster = toActor ? toActor.cluster || 'external' : 'unknown';
        
        const shouldShow = filter === 'all' || 
                          fromCluster === filter || 
                          toCluster === filter;
        
        if (shouldShow) {
            rel.classList.remove('filtered-out');
        } else {
            rel.classList.add('filtered-out');
        }
    });
}

function showActorModal(actor) {
    console.log('Showing actor modal for:', actor.name);
    
    const modal = document.getElementById('actor-modal');
    const title = document.getElementById('modal-title');
    const description = document.getElementById('modal-description');
    const issuesList = document.getElementById('modal-issues-list');
    
    title.textContent = actor.name;
    description.textContent = actor.description;
    
    // Clear and populate issues list
    issuesList.innerHTML = '';
    if (actor.issues && actor.issues.length > 0) {
        actor.issues.forEach(issue => {
            const li = document.createElement('li');
            li.textContent = issue;
            issuesList.appendChild(li);
        });
    } else {
        const li = document.createElement('li');
        li.textContent = 'No specific issues listed';
        issuesList.appendChild(li);
    }
    
    modal.classList.remove('hidden');
}

function showRelationshipModal(fromActor, toActor, type, description) {
    console.log('Showing relationship modal:', fromActor.name, '->', toActor.name);
    
    const modal = document.getElementById('relationship-modal');
    const title = document.getElementById('rel-modal-title');
    const desc = document.getElementById('rel-modal-description');
    
    title.textContent = `${fromActor.name} ↔ ${toActor.name}`;
    desc.textContent = description || `${type.replace('-', ' ')} relationship between these actors.`;
    
    modal.classList.remove('hidden');
}

function closeModals() {
    console.log('Closing modals');
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => modal.classList.add('hidden'));
}