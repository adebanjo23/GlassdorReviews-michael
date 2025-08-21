import { Layout } from "antd";
import { SearchBar, CompanyList, ReviewsList } from "./components/modules";
import { useSearchStore } from "./store/searchStore";
import "./App.css";

const { Header, Content } = Layout;

function App() {
  const selectedCompany = useSearchStore((state) => state.selectedCompany);

  return (
    <Layout className="min-h-screen bg-gray-50">
      <Header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-3">
              <h1 className="text-xl font-bold text-gray-900">
                Company Review Dashboard
              </h1>
            </div>
          </div>
        </div>
      </Header>

      <Content className="flex-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="space-y-8">
            {/* Search Section */}
            <div className="space-y-6">
              <SearchBar />
              <CompanyList />
            </div>

            {/* Reviews Section */}
            {selectedCompany && (
              <div className="border-t pt-8">
                <ReviewsList />
              </div>
            )}
          </div>
        </div>
      </Content>
    </Layout>
  );
}

export default App;
