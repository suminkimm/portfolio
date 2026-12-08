import DocumentationLink from "@/components/project/DocumentationLink";
import ProjectChapter, { ChapterSubhead } from "@/components/project/ProjectChapter";
import ProjectImpact from "@/components/project/ProjectImpact";
import ProjectLayout from "@/components/project/ProjectLayout";
import { DOCUMENTATION_URLS } from "@/content/projects";

const IMPACT =
  "Customers can add their existing Azure machines to an AKS cluster from the Azure Portal, without signing into each machine to set it up.";

const CHAPTERS = [
  { id: "overview", label: "Overview" },
  { id: "problem", label: "Problem" },
  { id: "impact", label: "Impact" },
  { id: "solution", label: "Solution" },
  { id: "engineering", label: "Engineering complexity" },
  { id: "outcome", label: "Outcome" },
];

const FACTS = [
  { label: "Role", value: "Software engineer" },
  { label: "Product", value: "Azure Kubernetes Service" },
  {
    label: "Team",
    value: "Product management, design, and AKS backend engineering",
  },
  {
    label: "Documentation",
    value: <DocumentationLink href={DOCUMENTATION_URLS.flexNodes} />,
  },
];

export default function FlexNodes() {
  return (
    <ProjectLayout
      title="Flex Nodes for AKS"
      kicker="Microsoft • Azure Kubernetes Service"
      summary="Onboarding customer-managed machines to AKS through the Azure Portal."
      facts={FACTS}
      chapters={CHAPTERS}
    >
      <ProjectChapter id="overview" label="Overview" title="Adding customer-managed machines to AKS clusters">
        <p>
          Flex nodes extend AKS to virtual machines and bare metal hosts that customers manage themselves,
          including machines outside the cluster&apos;s Azure region. The customer keeps control of the machine,
          and AKS joins it to the cluster and manages its Kubernetes configuration.
          <strong>
            {" "}
            I built the Azure Portal experience for onboarding these machines, working with product management,
            design, and the AKS backend engineers.
          </strong>
        </p>
      </ProjectChapter>

      <ProjectChapter id="problem" label="Problem" title="Onboarding was manual and hard to understand">
        <p>
          Before the Portal experience, customers had to prepare every machine themselves, sign into each one,
          and run the setup script on it. This took a lot of manual work, especially across many machines.
        </p>
        <p>
          Flex nodes are also a new kind of node pool. In a standard node pool, AKS manages the virtual
          machines. In a flex node pool, the customer owns the host.
          <strong>
            {" "}
            The UX challenge was introducing this model clearly, so customers understood what AKS manages and
            what they are still responsible for.
          </strong>
        </p>
      </ProjectChapter>

      <ProjectImpact>{IMPACT}</ProjectImpact>

      <ProjectChapter id="solution" label="Solution" title="Two onboarding paths based on where the machine runs">
        <p>
          The Portal can do more for machines in Azure than for machines outside it, so the experience has a
          separate path for each. My work included:
        </p>
        <ul className="chapter-bullets">
          <li>Selecting existing Azure machines, with permission checks</li>
          <li>Running the onboarding script for the customer on Azure machines</li>
          <li>A download path for machines outside Azure</li>
          <li>Deployment progress for the multistep onboarding</li>
          <li>A call to action for flex node pools with no nodes</li>
        </ul>

        <ChapterSubhead>Selecting existing machines</ChapterSubhead>
        <p>
          Customers can choose from their existing Azure virtual machines and Azure Arc-enabled servers. The
          Portal checks their permissions on each machine before onboarding starts.
        </p>

        <ChapterSubhead>Onboarding Azure machines</ChapterSubhead>
        <p>
          For Azure machines, the Portal runs the onboarding script on each machine. Customers don&apos;t need to
          sign into the machines or run anything themselves.
        </p>

        <ChapterSubhead>Onboarding machines outside Azure</ChapterSubhead>
        <p>
          The Portal can&apos;t run the script on machines outside Azure. For these machines, customers download
          the onboarding script from the Portal and run it on each host.
        </p>

        <ChapterSubhead>Deployment progress</ChapterSubhead>
        <p>
          Onboarding an Azure machine has several steps and can take a while. The deployment view shows the
          progress of each step, so customers can see where onboarding is.
        </p>

        <ChapterSubhead>Empty flex node pools</ChapterSubhead>
        <p>
          A flex node pool can exist before any machines are onboarded. In the node pools list, the ready nodes
          column for that pool shows a link instead of a count. The link opens a page that explains how to add
          machines to the pool.
        </p>
      </ProjectChapter>

      <ProjectChapter
        id="engineering"
        label="Engineering complexity"
        title="Supporting different machines, long-running setup, and two sources of node data"
      >
        <div className="chapter-block-list">
          <p>
            <strong>Authentication:</strong> a machine can sign in with an Azure VM managed identity, an Azure
            Arc managed identity, or a service principal. I checked which method applied to each machine and
            modified the onboarding script to match.
          </p>
          <p>
            <strong>Remote script runs:</strong> running the onboarding script remotely can take a long time.
            The Portal had to track this multistep process and show its progress until it finished.
          </p>
          <p>
            <strong>Two objects per node:</strong> each node has an Azure machine resource and a Kubernetes node.
            I reconciled the two so the Portal shows one accurate view of each node.
          </p>
        </div>
      </ProjectChapter>

      <ProjectChapter id="outcome" label="Outcome" title="Public preview at Microsoft Ignite">
        <p>
          <strong>{IMPACT}</strong>
        </p>
        <p>Flex nodes for AKS launched in public preview at Microsoft Ignite.</p>
        <p>
          This project showed me how important it is to stay in close contact with the backend team. The API
          was still changing while I built the Portal experience, and some properties changed along the way, so
          I had to keep adapting the frontend to those changes.
        </p>
      </ProjectChapter>
    </ProjectLayout>
  );
}
